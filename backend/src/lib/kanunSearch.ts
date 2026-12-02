import type { Db } from "./supabase";
import { findArticleReferences } from "./citationCheck";
import { hukukiTerimler } from "./kanunTerimleri";

export type KanunMaddesiMatch = {
  id: string;
  kanun_no: string;
  kanun_adi: string;
  madde_no: string;
  baslik: string | null;
  icerik: string;
  created_at: string;
  similarity: number;
  /** True when the query named this article ("HMK 107") rather than describing it. */
  exact?: boolean;
};

class NonRetryableError extends Error {}

/**
 * The embedding service is not there at all: Ollama is not running, or the
 * bge-m3 model was never pulled. Common on a desktop install, so statute
 * search falls back to keyword matching instead of failing.
 */
export class EmbeddingUnavailableError extends NonRetryableError {}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options?: {
    retries?: number;
    initialDelayMs?: number;
    maxDelayMs?: number;
    factor?: number;
  },
): Promise<T> {
  const retries = options?.retries ?? 3;
  const initialDelayMs = options?.initialDelayMs ?? 500;
  const maxDelayMs = options?.maxDelayMs ?? 5000;
  const factor = options?.factor ?? 2;

  let attempt = 0;
  let delay = initialDelayMs;

  while (true) {
    try {
      return await fn();
    } catch (error) {
      attempt += 1;
      if (attempt > retries || error instanceof NonRetryableError) throw error;
      const jitter = Math.floor(Math.random() * delay * 0.2);
      const waitMs = Math.min(maxDelayMs, delay + jitter);
      await sleep(waitMs);
      delay = Math.min(maxDelayMs, delay * factor);
    }
  }
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// Her sağlayıcı kendi sütununa ve arama fonksiyonuna yazar; sorgu vektörü ile
// kayıtlı vektörler aynı modelden gelmezse benzerlik skorları anlamsızlaşır.
export const EMBEDDING_PROVIDERS = {
  "bge-m3": {
    dimensions: 1024,
    column: "embedding_bge_m3",
    matchFunction: "match_kanun_maddeleri_bge_m3",
  },
  openai: {
    dimensions: 1536,
    column: "embedding",
    matchFunction: "match_kanun_maddeleri",
  },
} as const;

export type EmbeddingProvider = keyof typeof EMBEDDING_PROVIDERS;

// The law's name and the article title go into the vector too, so queries
// like "KVKK açık rıza" match on them.
export function kanunEmbeddingText(row: {
  kanun_adi: string;
  madde_no: string;
  baslik: string | null;
  icerik: string;
}): string {
  const etiket = row.madde_no.replace(/^(Geçici|Ek) /, "$1 Madde ");
  const ad = /^(Geçici|Ek) /.test(row.madde_no) ? etiket : `Madde ${etiket}`;
  return `${row.kanun_adi} ${ad}${row.baslik ? ` – ${row.baslik}` : ""}\n${row.icerik}`;
}

export function getEmbeddingProvider(): EmbeddingProvider {
  const name = process.env.EMBEDDING_PROVIDER?.trim() || "bge-m3";
  if (!(name in EMBEDDING_PROVIDERS)) {
    throw new Error(
      `Unknown EMBEDDING_PROVIDER "${name}" (expected: ${Object.keys(EMBEDDING_PROVIDERS).join(", ")})`,
    );
  }
  return name as EmbeddingProvider;
}

async function postEmbeddingRequest(
  label: string,
  url: string,
  body: unknown,
  headers: Record<string, string> = {},
): Promise<unknown> {
  return await retryWithBackoff(async () => {
    let response: Response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headers },
        body: JSON.stringify(body),
      });
    } catch (error) {
      // Connection refused: nothing listens there, and retrying for seconds
      // only delays the keyword fallback.
      throw new EmbeddingUnavailableError(
        `${label} embedding service unreachable: ${error instanceof Error ? error.message : String(error)}`,
      );
    }

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      const message = `${label} embedding request failed (${response.status}): ${detail}`;
      // Ollama answers 404 for a model that was never pulled.
      if (label === "Ollama" && response.status === 404) throw new EmbeddingUnavailableError(message);
      // 429 ve 5xx geçici olabilir; diğer 4xx'ler (geçersiz anahtar, hatalı istek) tekrar denenmez.
      const retryable = response.status === 429 || response.status >= 500;
      throw retryable ? new Error(message) : new NonRetryableError(message);
    }

    return await response.json();
  }, { retries: 4, initialDelayMs: 500, maxDelayMs: 6000 });
}

export async function createTextEmbeddings(
  texts: string[],
  provider: EmbeddingProvider = getEmbeddingProvider(),
): Promise<number[][]> {
  let embeddings: number[][] | undefined;

  if (provider === "bge-m3") {
    const baseUrl = process.env.OLLAMA_URL?.trim() || "http://localhost:11434";
    const payload = (await postEmbeddingRequest("Ollama", `${baseUrl}/api/embed`, {
      model: "bge-m3",
      input: texts,
    })) as { embeddings?: number[][] };
    embeddings = payload.embeddings;
  } else {
    const payload = (await postEmbeddingRequest(
      "OpenAI",
      "https://api.openai.com/v1/embeddings",
      { model: "text-embedding-3-small", input: texts },
      { Authorization: `Bearer ${requireEnv("OPENAI_API_KEY")}` },
    )) as { data?: Array<{ embedding?: number[] }> };
    embeddings = payload.data?.map((d) => d.embedding ?? []);
  }

  if (!embeddings || embeddings.length !== texts.length) {
    throw new Error(`${provider} response did not include ${texts.length} embedding vector(s)`);
  }
  const expected = EMBEDDING_PROVIDERS[provider].dimensions;
  for (const embedding of embeddings) {
    if (embedding.length !== expected) {
      throw new Error(
        `${provider} embedding has ${embedding.length} dimensions; expected ${expected}`,
      );
    }
  }

  return embeddings;
}

export async function searchKanunMaddeleri(
  db: Db,
  params: {
    query: string;
    limit: number;
    matchThreshold: number;
    /** Adds the statute's terms for everyday wording (lib/kanunTerimleri); default on. */
    termExpansion?: boolean;
  },
): Promise<KanunMaddesiMatch[]> {
  const provider = getEmbeddingProvider();
  const terms = params.termExpansion === false ? [] : hukukiTerimler(params.query);
  // Each term gets its own query: two concepts in one embedding ("istifa" and
  // "kıdem") pull it between two laws and neither article ranks well.
  const texts = terms.length ? terms.map((t) => `${params.query} ${t}`) : [params.query];
  const embeddings = await createTextEmbeddings(texts, provider);
  const lists = await Promise.all(
    embeddings.map((embedding) =>
      retryWithBackoff(async () => {
        const { data, error } = await db.rpc(EMBEDDING_PROVIDERS[provider].matchFunction, {
          query_embedding: embedding,
          match_count: params.limit,
          match_threshold: params.matchThreshold,
        });
        if (error) throw new Error(error.message);
        return (data ?? []) as KanunMaddesiMatch[];
      }),
    ),
  );
  if (lists.length === 1) return lists[0];
  const best = new Map<string, KanunMaddesiMatch>();
  for (const m of lists.flat()) {
    const prev = best.get(m.id);
    if (!prev || prev.similarity < m.similarity) best.set(m.id, m);
  }
  return [...best.values()].sort((x, y) => y.similarity - x.similarity).slice(0, params.limit);
}

// A bare reference like "HMK 107" carries almost no meaning for the embedding
// model (similarity ~0.45, below the threshold), so referenced articles are
// read directly and listed first, ahead of the semantic matches.
export async function searchKanunWithReferences(
  db: Db,
  params: {
    query: string;
    limit: number;
    matchThreshold: number;
  },
): Promise<KanunMaddesiMatch[]> {
  const refs = findArticleReferences(params.query).slice(0, params.limit);
  const exact: KanunMaddesiMatch[] = [];
  if (refs.length > 0) {
    const { data, error } = await db
      .from("kanun_maddeleri")
      .select("id, kanun_no, kanun_adi, madde_no, baslik, icerik, created_at")
      .in("kanun_no", [...new Set(refs.map((r) => r.kanun_no))])
      .in("madde_no", [...new Set(refs.map((r) => r.madde_no))]);
    if (error) throw new Error(error.message);
    const rows = (data ?? []) as Omit<KanunMaddesiMatch, "similarity">[];
    for (const ref of refs) {
      const row = rows.find((r) => r.kanun_no === ref.kanun_no && r.madde_no === ref.madde_no);
      if (row) exact.push({ ...row, similarity: 1, exact: true });
    }
  }
  let semantic: KanunMaddesiMatch[];
  try {
    semantic = await searchKanunMaddeleri(db, params);
  } catch (error) {
    if (!(error instanceof EmbeddingUnavailableError)) throw error;
    console.warn(`[kanun-search] ${error.message}; using keyword search`);
    semantic = await searchKanunByKeywords(db, params);
  }
  const seen = new Set(exact.map((m) => m.id));
  return [...exact, ...semantic.filter((m) => !seen.has(m.id))].slice(0, params.limit);
}

const KEYWORD_STOPWORDS = new Set([
  "ve", "veya", "ile", "için", "gibi", "bir", "bu", "şu", "olan", "olarak",
  "ise", "ama", "fakat", "hangi", "nasıl", "nedir", "midir", "mıdır", "var",
  "yok", "kadar", "daha", "çok", "her", "hakkında", "göre",
]);

/**
 * Crude Turkish stems for substring matching: suffixes pile up at the end of
 * a word ("kiracının", "kiracıya"), so a prefix of the word finds its forms.
 */
export function keywordStems(query: string): string[] {
  const words = query.toLocaleLowerCase("tr").match(/\p{L}{3,}/gu) ?? [];
  const stems = words
    .filter((word) => !KEYWORD_STOPWORDS.has(word))
    .map((word) => word.slice(0, Math.max(4, word.length - 3)));
  return [...new Set(stems)].slice(0, 6);
}

/**
 * Statute search without the embedding model: articles containing any of
 * the query's stems, ranked by how many distinct stems they contain.
 * "similarity" is that share, so the caller's threshold still means
 * something.
 */
export async function searchKanunByKeywords(
  db: Db,
  params: { query: string; limit: number },
): Promise<KanunMaddesiMatch[]> {
  const stems = keywordStems(params.query);
  if (stems.length === 0) return [];
  const { data, error } = await db
    .from("kanun_maddeleri")
    .select("id, kanun_no, kanun_adi, madde_no, baslik, icerik, created_at")
    .or(stems.flatMap((stem) => [`icerik.ilike.*${stem}*`, `baslik.ilike.*${stem}*`]).join(","))
    .limit(300);
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as Omit<KanunMaddesiMatch, "similarity">[];
  return rows
    .map((row) => {
      const text = `${row.baslik ?? ""} ${row.icerik}`.toLocaleLowerCase("tr");
      const hits = stems.filter((stem) => text.includes(stem)).length;
      return { ...row, similarity: hits / stems.length };
    })
    .filter((row) => row.similarity > 0)
    .sort((a, b) => b.similarity - a.similarity || a.icerik.length - b.icerik.length)
    .slice(0, params.limit);
}
