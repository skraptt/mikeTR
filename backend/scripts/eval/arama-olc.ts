/**
 * Kanun aramasını modelsiz ölçer: her sorunun beklenen maddesi arama
 * sonuçlarında kaçıncı sırada çıkıyor?
 *
 *   npx tsx scripts/eval/arama-olc.ts [--model-sonuclari <dosya.json>]
 *
 * Sorgular: sorunun tam metni ve (verilirse) bir model koşusunda modelin
 * kendi yazdığı arama ifadeleri. Yöntemler: anlam (BGE-M3), anahtar kelime
 * ve ikisinin sıra birleştirmesi (RRF). Asıl araç modele ilk 6 sonucu ve
 * yalnızca benzerliği 0,5'in üstündekileri verir; tablo ikisini de gösterir.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { parse as parseYaml } from "yaml";
import { createServerSupabase } from "../../src/lib/supabase";
import {
  searchKanunByKeywords,
  searchKanunMaddeleri,
  type KanunMaddesiMatch,
} from "../../src/lib/kanunSearch";

const ROOT = path.resolve(__dirname, "../../..");
const DERIN = 50;
const ARAC_LIMITI = 6;
const ARAC_ESIGI = 0.5;
const RRF_K = 60;

type Madde = { kanun: string; madde: string };
type Soru = { id: string; soru: string; beklenen_maddeler?: Madde[] };
type Sira = { sira: number | null; benzerlik: number | null };
type Yontem = "anlam" | "kelime" | "birlesik";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

const anahtar = (m: { kanun_no: string; madde_no: string }) => `${m.kanun_no}|${m.madde_no}`;

function rrf(listeler: KanunMaddesiMatch[][]): KanunMaddesiMatch[] {
  const puan = new Map<string, { m: KanunMaddesiMatch; p: number }>();
  for (const liste of listeler)
    liste.forEach((m, i) => {
      const k = anahtar(m);
      const e = puan.get(k) ?? { m, p: 0 };
      e.p += 1 / (RRF_K + i + 1);
      puan.set(k, e);
    });
  return [...puan.values()].sort((a, b) => b.p - a.p).map((e) => e.m);
}

function siraBul(liste: KanunMaddesiMatch[], hedef: Madde): Sira {
  const i = liste.findIndex((m) => m.kanun_no === hedef.kanun && m.madde_no === hedef.madde);
  return i < 0 ? { sira: null, benzerlik: null } : { sira: i + 1, benzerlik: liste[i].similarity };
}

async function ara(db: ReturnType<typeof createServerSupabase>, sorgu: string) {
  const anlam = await searchKanunMaddeleri(db, { query: sorgu, limit: DERIN, matchThreshold: 0 });
  const kelime = await searchKanunByKeywords(db, { query: sorgu, limit: DERIN });
  return { anlam, kelime, birlesik: rrf([anlam, kelime]) } satisfies Record<Yontem, KanunMaddesiMatch[]>;
}

/** Birden çok sorguda en iyi sıra: model aramaların hepsinin sonucunu görür. */
function enIyi(siralar: Sira[]): Sira {
  return siralar.reduce<Sira>(
    (a, b) => (b.sira !== null && (a.sira === null || b.sira < a.sira) ? b : a),
    { sira: null, benzerlik: null },
  );
}

const goster = (s: Sira) => (s.sira === null ? "—" : `${s.sira}${s.benzerlik !== null ? ` (${s.benzerlik.toFixed(2)})` : ""}`);

async function main() {
  const set = parseYaml(fs.readFileSync(path.join(ROOT, "evals/tr-legal/sorular.yaml"), "utf8")) as {
    sorular: Soru[];
  };
  const modelSorgulari = new Map<string, string[]>();
  const dosya = arg("model-sonuclari");
  if (dosya) {
    const r = JSON.parse(fs.readFileSync(path.resolve(dosya), "utf8")) as {
      sonuclar: { id: string; araclar: { ad: string; girdi: { query?: string } }[] }[];
    };
    for (const s of r.sonuclar)
      modelSorgulari.set(
        s.id,
        s.araclar.filter((a) => a.ad === "search_kanun_maddeleri" && a.girdi.query).map((a) => a.girdi.query!),
      );
  }

  const db = createServerSupabase();
  const satirlar: string[] = [];
  const ozet: Record<string, { ilk6: number; esikli: number; toplam: number }> = {};
  const say = (ad: string, s: Sira, yontem: Yontem) => {
    const o = (ozet[ad] ??= { ilk6: 0, esikli: 0, toplam: 0 });
    o.toplam++;
    if (s.sira !== null && s.sira <= ARAC_LIMITI) {
      o.ilk6++;
      // Eşik yalnızca anlam aramasında anlamlı (kelime puanı başka ölçek).
      if (yontem !== "anlam" || (s.benzerlik ?? 0) >= ARAC_ESIGI) o.esikli++;
    }
  };

  for (const q of set.sorular) {
    if (!q.beklenen_maddeler?.length) continue;
    const tam = await ara(db, q.soru);
    const modelinkiler = await Promise.all((modelSorgulari.get(q.id) ?? []).map((s) => ara(db, s)));
    for (const hedef of q.beklenen_maddeler) {
      const hucre: string[] = [];
      for (const y of ["anlam", "kelime", "birlesik"] as Yontem[]) {
        const s = siraBul(tam[y], hedef);
        say(`soru/${y}`, s, y);
        hucre.push(goster(s));
      }
      if (dosya) {
        for (const y of ["anlam", "kelime", "birlesik"] as Yontem[]) {
          const s = enIyi(modelinkiler.map((m) => siraBul(m[y], hedef)));
          say(`model/${y}`, s, y);
          hucre.push(modelinkiler.length ? goster(s) : "arama yok");
        }
      }
      const ilkAnlam = tam.anlam.slice(0, 3).map((m) => `${m.kanun_no}/${m.madde_no}`).join(", ");
      satirlar.push(`| ${q.id} | ${hedef.kanun} md. ${hedef.madde} | ${hucre.join(" | ")} | ${ilkAnlam} |`);
    }
  }

  const baslik = dosya
    ? "| Soru | Beklenen | Soru: anlam | Soru: kelime | Soru: birleşik | Model: anlam | Model: kelime | Model: birleşik | Soru ile anlamda ilk 3 |\n|---|---|---|---|---|---|---|---|---|"
    : "| Soru | Beklenen | Anlam | Kelime | Birleşik | Anlamda ilk 3 |\n|---|---|---|---|---|---|";
  const ozetSatirlari = Object.entries(ozet).map(
    ([ad, o]) => `| ${ad} | ${o.ilk6}/${o.toplam} | ${o.esikli}/${o.toplam} |`,
  );
  const rapor = [
    `# Kanun araması ölçümü — ${new Date().toISOString().slice(0, 10)}`,
    "",
    `Hücre: beklenen maddenin sırası (anlam aramasında benzerlik). "—": ilk ${DERIN} içinde yok.`,
    "",
    "## Özet",
    "",
    `| Sorgu/yöntem | İlk ${ARAC_LIMITI}'da | Araç modele verirdi |`,
    "|---|---|---|",
    ...ozetSatirlari,
    "",
    "## Ayrıntı",
    "",
    baslik,
    ...satirlar,
    "",
  ].join("\n");
  const cikti = path.join(ROOT, "evals/tr-legal/sonuclar", `arama-${new Date().toISOString().slice(0, 10)}.md`);
  fs.writeFileSync(cikti, rapor);
  console.log(rapor);
  console.log(`→ ${path.relative(ROOT, cikti)}`);
}

main().catch((error) => {
  console.error("[arama-olc] hata:", error instanceof Error ? error.message : error);
  process.exit(1);
});
