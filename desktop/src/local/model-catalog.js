// This is a reviewed download catalog, not renderer-provided configuration.
// Pins verified against the official release/registry on 2026-09-23;
// mikeTR re-pinned qwen3.5:2b on 2026-11-30 after the tag was republished.
const OLLAMA_URL = "http://127.0.0.1:42816";
const RUNTIME = Object.freeze({
  version: "0.34.3",
  url: "https://github.com/ollama/ollama/releases/download/v0.34.3/ollama-darwin.tgz",
  sha256: "2c45865f94bce0d4d1d2567603dd2fdacaf375585220a175aa4800105193d36e",
  sizeBytes: 158600511,
  license: "MIT",
});
const layers = (entries) => Object.freeze(entries.map(([digest, sizeBytes]) => Object.freeze({ digest, sizeBytes })));
// Kept for approved existing installs and explicit developer comparisons.
// More RAM alone is not evidence that 4B is a better Mike starter.
const MODEL = Object.freeze({
  id: "ollama/qwen3.5:4b",
  tag: "qwen3.5:4b",
  name: "Qwen 3.5 4B",
  license: "Apache-2.0",
  licenseUrl: "https://huggingface.co/Qwen/Qwen3.5-4B/blob/main/LICENSE",
  sourceUrl: "https://ollama.com/library/qwen3.5:4b",
  digest: "d8b0f5e9760cd1682034f292d7ef72ec46f432149be0df7574bf2d6e92e38c04",
  downloadBytes: 3324173934,
  layers: layers([
    ["e56a899b1540860385465756dd308c84417410b94dbc1c380adffd20a921ca60", 675569120],
    ["a9d0a3e1d8c91732a3812becd31f8d4a8ff57414903f226306069f0437e2ac50", 2648593216],
    ["b507b9c2f6ca642bffcd06665ea7c91f235fd32daeefdf875a0f938db05fb315", 13],
    ["50cbab8a892c5f2993b8c7351a99182507472def3b1374558308605d99b86b32", 11343],
    ["9371364b27a52acac9d87f88bd93c9db1174d8d6ec57f6888925cdc1788871ff", 65],
    ["788a4d94bc3f431ac0cd067005be4b838a09330427962952420b05d10ecf84db", 177],
  ]),
  contextLength: 16384,
  recommendedMemoryBytes: 16 * 1024 ** 3,
  minimumMemoryBytes: 8 * 1024 ** 3,
  diskReserveBytes: 1024 ** 3,
});

const SMALL_MODEL = Object.freeze({
  ...MODEL,
  id: "ollama/qwen3.5:2b",
  tag: "qwen3.5:2b",
  name: "Qwen 3.5 2B",
  licenseUrl: "https://huggingface.co/Qwen/Qwen3.5-2B/blob/main/LICENSE",
  sourceUrl: "https://ollama.com/library/qwen3.5:2b",
  digest: "0689d44085e06d165161a8a9a1731344278cfb5aade63a3c3dbdb48ab54b130a",
  downloadBytes: 2683396812,
  layers: layers([
    ["5ddf560e34046fd958b2576324f2a9b57d70f297afe6526958d60a23f3bfc20b", 671372768],
    ["e8bf47d40c5ba68baf8f3e503ee36710da6e8641cb0a670a508cff5b3f0cfbf7", 2012012448],
    ["b507b9c2f6ca642bffcd06665ea7c91f235fd32daeefdf875a0f938db05fb315", 13],
    ["50cbab8a892c5f2993b8c7351a99182507472def3b1374558308605d99b86b32", 11343],
    ["9371364b27a52acac9d87f88bd93c9db1174d8d6ec57f6888925cdc1788871ff", 65],
    ["0f7af3a2d4145d7e4dbc9dbab778ac7a6aee7104fb93570c047726b5a816781f", 175],
  ]),
  contextLength: 8192,
  recommendedMemoryBytes: 8 * 1024 ** 3,
});
const MODELS = Object.freeze([SMALL_MODEL, MODEL]);

// mikeTR: statute search embeds queries with BGE-M3 (the bundled statute
// vectors were made with it), so the runtime carries it next to the chat
// model. Without it the search falls back to keyword matching.
// Pinned from the registry manifest pulled on 2026-10-10.
const EMBEDDING_MODEL = Object.freeze({
  tag: "bge-m3",
  manifestPath: ["bge-m3", "latest"],
  name: "BGE-M3",
  license: "MIT",
  sourceUrl: "https://ollama.com/library/bge-m3",
  digest: "7907646426070047a77226ac3e684fbbe8410524f7b4a74d02837e43f2146bab",
  downloadBytes: 1157672605,
  layers: layers([
    ["daec91ffb5dd0c27411bd71f29932917c49cf529a641d0168496c3a501e3062c", 1157671200],
    ["a406579cd136771c705c521db86ca7d60a6f3de7c9b5460e6193a2df27861bde", 1068],
    ["0c4c9c2a325fb1cdafec606e6809cb745f1cb26a6d919994400d27372303e276", 337],
  ]),
});
function chooseStarterModel() {
  // Use the evaluated 2B preset on every supported Mac. A saved approved
  // selection is restored by the manager without changing existing installs.
  return SMALL_MODEL;
}

module.exports = { MODEL, SMALL_MODEL, MODELS, EMBEDDING_MODEL, chooseStarterModel, RUNTIME, OLLAMA_URL };
