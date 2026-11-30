// mikeTR: loads the bundled statute snapshot into a new workspace — the
// desktop counterpart of docker/db-init/load-kanunlar.sh. The article texts
// arrive with their BGE-M3 vectors, so statute search works without
// embedding some 9,000 articles on the user's machine. The bundled Postgres
// has no psql, so the CSV is parsed here and inserted in batches.

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const SNAPSHOT = "kanun-maddeleri.csv.gz";
const DATES = "kanunlar-guncellik.csv";
const BATCH = 250;

// RFC 4180 as Postgres COPY ... (format csv) writes it: an unquoted empty
// field is NULL, a quoted one is an empty string.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  let wasQuoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      quoted = true;
      wasQuoted = true;
    } else if (ch === ",") {
      row.push(field === "" && !wasQuoted ? null : field);
      field = "";
      wasQuoted = false;
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field === "" && !wasQuoted ? null : field);
      rows.push(row);
      row = [];
      field = "";
      wasQuoted = false;
    } else {
      field += ch;
    }
  }
  if (field !== "" || wasQuoted || row.length > 0) {
    row.push(field === "" && !wasQuoted ? null : field);
    rows.push(row);
  }
  return rows;
}

async function loadKanunSnapshot(withPg, backendDir, status = () => {}) {
  const dir = path.join(backendDir, "setup-data");
  const snapshot = path.join(dir, SNAPSHOT);
  if (!fs.existsSync(snapshot)) return 0;

  return withPg(async (client) => {
    const { rows } = await client.query("select count(*)::int as n from public.kanun_maddeleri");
    if (rows[0].n > 0) return 0;

    status("Kanunlar yükleniyor (yaklaşık 9.000 madde)…");
    const articles = parseCsv(zlib.gunzipSync(fs.readFileSync(snapshot)).toString("utf8"));
    await client.query("begin");
    try {
      for (let start = 0; start < articles.length; start += BATCH) {
        const batch = articles.slice(start, start + BATCH);
        const values = [];
        const placeholders = batch.map((article, r) => {
          values.push(...article.slice(0, 6));
          const p = (c) => `$${r * 6 + c}`;
          return `(${p(1)}, ${p(2)}, ${p(3)}, ${p(4)}, ${p(5)}, ${p(6)}::extensions.vector)`;
        });
        await client.query(
          `insert into public.kanun_maddeleri
             (kanun_no, kanun_adi, madde_no, baslik, icerik, embedding_bge_m3)
           values ${placeholders.join(", ")}`,
          values,
        );
      }

      // When each law was last confirmed current; the daily check moves
      // these on.
      const datesFile = path.join(dir, DATES);
      if (fs.existsSync(datesFile)) {
        for (const [kanunNo, guncellik, sonKontrol] of parseCsv(fs.readFileSync(datesFile, "utf8"))) {
          await client.query(
            "update public.kanunlar set guncellik_tarihi = $2, son_kontrol = $3 where kanun_no = $1",
            [kanunNo, guncellik, sonKontrol],
          );
        }
      }
      await client.query("commit");
    } catch (err) {
      await client.query("rollback");
      throw new Error(`statute snapshot failed: ${String(err.message).slice(0, 2000)}`);
    }
    return articles.length;
  });
}

module.exports = { parseCsv, loadKanunSnapshot };
