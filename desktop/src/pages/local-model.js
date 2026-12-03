/* No URLs, model names or executable arguments cross the privileged bridge. */
const bridge = window.mikeDesktop;
const byId = (id) => document.getElementById(id);
const gb = (bytes) => (bytes / 1e9).toFixed(1);
let busy = false;
const activeStates = new Set(["starting", "downloading", "verifying", "benchmarking"]);

function render(snapshot) {
  busy = activeStates.has(snapshot.state);
  const ready = snapshot.state === "ready";
  byId("model-heading").textContent = snapshot.modelName;
  byId("model-detail").textContent = `İsteğe bağlı ${gb(snapshot.downloadBytes)} GB indirme · Apache 2.0 · bu Mac'te çalışır`;
  byId("hardware").textContent = snapshot.hardware?.recommendation || "Cihaz bilgisi alınamadı. Yerel model olmadan devam edebilirsiniz.";
  byId("state").textContent = ({"not-installed":"İndirilmedi", starting:"Başlatılıyor", downloading:"İndiriliyor", verifying:"Model kontrol ediliyor", ready:"Hazır", benchmarking:"Ölçülüyor", cancelled:"İndirme iptal edildi", error:"Dikkat gerekiyor"})[snapshot.state] || "Kontrol ediliyor";
  byId("status").textContent = ready ? "Yerel modeliniz hazır. Henüz bir model seçmediyseniz çalışma alanı açılınca bu model seçilir." : "";
  byId("error").textContent = snapshot.error || "";
  byId("error").hidden = !snapshot.error;
  byId("progress-area").hidden = !busy;
  if (snapshot.state === "downloading") {
    byId("progress").value = snapshot.progress || 0;
    byId("progress-label").textContent = `${gb(snapshot.downloadBytes)} GB'ın ${gb(snapshot.completedBytes || 0)} GB'ı indi`;
  } else {
    byId("progress").removeAttribute("value");
    byId("progress-label").textContent = byId("state").textContent;
  }
  byId("install").hidden = ready;
  byId("install").disabled = busy || !snapshot.hardware?.supported;
  byId("install").textContent = snapshot.state === "cancelled" || snapshot.state === "error" ? "Tekrar dene" : `Yerel yapay zekâyı indir · ${gb(snapshot.downloadBytes)} GB`;
  byId("cancel").hidden = !busy;
  byId("continue").disabled = busy;
  byId("continue").textContent = ready ? "Çalışma alanını aç" : "Yerel model olmadan devam et";
  byId("continue").classList.toggle("primary", ready);
  byId("no-model").hidden = ready;
  byId("measurement").hidden = !ready && !snapshot.benchmark;
  byId("benchmark").disabled = busy || !ready;
  byId("server").disabled = busy;
  byId("export").disabled = busy;
  byId("model-source").href = snapshot.modelId === "ollama/qwen3.5:4b" ? "https://huggingface.co/Qwen/Qwen3.5-4B" : "https://huggingface.co/Qwen/Qwen3.5-2B";
  const result = snapshot.benchmark;
  if (result) {
    const rate = Number.isFinite(result.tokensPerSecond) ? `saniyede ${result.tokensPerSecond.toFixed(1)} token` : "hız ölçülemedi";
    const passed = result.checks.filter((check) => check.passed).length;
    byId("results").textContent = `${result.totalChecks} bilgiden ${passed} tanesi doğru · ${(result.latencyMs / 1000).toFixed(1)} sn · ${rate}. ${result.passed ? "Deneme başarılı." : "Model bazı bilgileri kaçırdı; bu modele güvenmeden önce çıktıları kontrol edin."}`;
  }
}
async function perform(action) {
  try { const state = await action(); if (state) render(state); }
  catch { byId("error").hidden = false; byId("error").textContent = "İşlem tamamlanamadı. Tekrar deneyin ya da mikeTR menüsünden Yerel yapay zekâ ekranını yeniden açın."; }
}
byId("install").addEventListener("click", () => perform(() => bridge.installLocalModel()));
byId("cancel").addEventListener("click", () => perform(() => bridge.cancelLocalModel()));
byId("benchmark").addEventListener("click", () => perform(() => bridge.benchmarkLocalModel()));
byId("continue").addEventListener("click", () => { if (!busy) void perform(() => bridge.openLocalWorkspace()); });
byId("server").addEventListener("click", () => { if (!busy) void bridge.openConnect(); });
byId("export").addEventListener("click", async () => {
  try {
    const saved = await bridge.exportLocalModelBrief();
    byId("export-status").textContent = saved ? "Özet kaydedildi. Model ve cihaz ölçümlerini içerir; sohbetler ve belgeler dahil değildir." : "";
  } catch { byId("export-status").textContent = "Özet kaydedilemedi. Tekrar deneyin."; }
});
bridge.onLocalModelStatus(render);
void perform(() => bridge.localModelStatus());
