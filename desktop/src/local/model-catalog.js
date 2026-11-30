// This is a reviewed download catalog, not renderer-provided configuration.
// Pins verified against the official release/registry on 2026-09-23.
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
  digest: "2a654d98e6fba55d452b7043684e9b57a947e393bbffa62485a7aac05ee4eefd",
  downloadBytes: 3389983735,
  layers: layers([
    ["81fb60c7daa80fc1123380b98970b320ae233409f0f71a72ed7b9b0d62f40490", 3389971840],
    ["7339fa418c9ad3e8e12e74ad0fd26a9cc4be8703f9c110728a992b193be85cb2", 11355],
    ["9371364b27a52acac9d87f88bd93c9db1174d8d6ec57f6888925cdc1788871ff", 65],
    ["de9fed2251b37295b763727a59ca35cf5cfe5c7379bc3e2104b2ce3c145aa887", 475],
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
  digest: "324d162be6ca5629ae4517c8710434d0bd2d665bc94dbad46e9af8fbf8a2f0df",
  downloadBytes: 2741192820,
  layers: layers([
    ["b709d81508a078a686961de6ca07a953b895d9b286c46e17f00fb267f4f2d297", 2741180928],
    ["9be69ef463066202c1b1bd299aaf42bad370a01ba4b40d293617859720776c17", 11354],
    ["9371364b27a52acac9d87f88bd93c9db1174d8d6ec57f6888925cdc1788871ff", 65],
    ["ee043a99abe5e8317272712ed08ee2993af1f7930d69aefa3eba562cdc2822bd", 473],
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
  digest: "7d6f58682469e9b05a020f9e52cd9ba1abd6c99c4016dae95ade7d94b7420083",
  downloadBytes: 1157673168,
  layers: layers([
    ["daec91ffb5dd0c27411bd71f29932917c49cf529a641d0168496c3a501e3062c", 1157671200],
    ["a406579cd136771c705c521db86ca7d60a6f3de7c9b5460e6193a2df27861bde", 1068],
    ["7907646426070047a77226ac3e684fbbe8410524f7b4a74d02837e43f2146bab", 563],
    ["0c4c9c2a325fb1cdafec606e6809cb745f1cb26a6d919994400d27372303e276", 337],
  ]),
});
function chooseStarterModel() {
  // Use the evaluated 2B preset on every supported Mac. A saved approved
  // selection is restored by the manager without changing existing installs.
  return SMALL_MODEL;
}

module.exports = { MODEL, SMALL_MODEL, MODELS, EMBEDDING_MODEL, chooseStarterModel, RUNTIME, OLLAMA_URL };
