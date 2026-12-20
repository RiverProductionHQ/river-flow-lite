const $ = (id) => document.getElementById(id);
const canvas = $("screen");
const sizes = { "9:16": [720, 1280], "1:1": [720, 720], "16:9": [1280, 720] };
const presets = {
  soda: ["ZEST", "BLOOD ORANGE", "#fc421a"],
  orbit: ["ORBIT", "HELLO, EARTH!", "#7752ec"],
};
let ru = navigator.language.startsWith("ru");
let phase = 0,
  previous = performance.now(),
  recording = null;
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const tr = (en, rus) => (ru ? rus : en);

function language() {
  document.documentElement.lang = ru ? "ru" : "en";
  for (const el of document.querySelectorAll("[data-ru]"))
    el.textContent = tr(el.dataset.en, el.dataset.ru);
  $("lang").textContent = tr("RU", "EN");
  $("status").textContent = tr(
    "Silent clips. Everything runs in this tab.",
    "Ролик без звука. Вся обработка идёт в этой вкладке.",
  );
}
function draw() {
  render(
    canvas,
    $("scene").value,
    $("title").value.trim(),
    $("line").value.trim(),
    $("color").value,
    phase,
  );
  $("seek").value = Math.round(phase * 1000);
  $("time").textContent =
    (phase * Number($("length").value)).toFixed(1) +
    " / " +
    $("length").value +
    " s";
  $("play").textContent = playing ? "Ⅱ" : "▶";
}
function loop(now) {
  if (playing) {
    phase =
      (phase +
        Math.max(0, now - previous) / (1000 * Number($("length").value))) %
      1;
    draw();
  }
  previous = now;
  requestAnimationFrame(loop);
}
function download(blob, extension) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "flow-" + $("scene").value + "." + extension;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function lock(on) {
  for (const node of document.querySelectorAll("button,input,select"))
    node.disabled = on;
}
function video() {
  const format =
    window.MediaRecorder &&
    ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/mp4"].find((m) =>
      MediaRecorder.isTypeSupported(m),
    );
  if (!format || !canvas.captureStream) {
    $("status").textContent = tr(
      "Try a current desktop Chrome or Edge for video.",
      "Для видео открой в свежем Chrome или Edge на ПК.",
    );
    return;
  }
  let stream,
    timer,
    failed = false;
  const wasPlaying = playing,
    before = phase,
    chunks = [];
  function finish(ok) {
    clearTimeout(timer);
    if (stream) stream.getTracks().forEach((track) => track.stop());
    recording = null;
    playing = wasPlaying;
    phase = before;
    lock(false);
    draw();
    $("status").textContent = ok
      ? tr("Video ready", "Видео готово")
      : tr(
          "Export stopped. Keep this tab visible and try again.",
          "Запись прервана. Оставь вкладку открытой и повтори.",
        );
  }
  try {
    stream = canvas.captureStream(30);
    const rec = new MediaRecorder(stream, {
      mimeType: format,
      videoBitsPerSecond: 6000000,
    });
    rec.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };
    rec.onerror = () => {
      failed = true;
    };
    rec.onstop = () => {
      const ok = !failed && chunks.length > 0;
      if (ok)
        download(
          new Blob(chunks, { type: format }),
          format.includes("mp4") ? "mp4" : "webm",
        );
      finish(ok);
    };
    recording = () => {
      failed = true;
      if (rec.state === "recording") rec.stop();
    };
    lock(true);
    phase = 0;
    playing = true;
    previous = performance.now();
    rec.start();
    draw();
    $("status").textContent = tr(
      "Recording… Keep this tab visible.",
      "Идёт запись. Не сворачивай вкладку.",
    );
    timer = setTimeout(
      () => {
        if (rec.state === "recording") rec.stop();
      },
      Number($("length").value) * 1000,
    );
  } catch {
    finish(false);
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden && recording) recording();
});
document.querySelector("form").onsubmit = (e) => e.preventDefault();
$("lang").onclick = () => {
  ru = !ru;
  language();
};
$("play").onclick = () => {
  playing = !playing;
  draw();
};
$("seek").oninput = () => {
  playing = false;
  phase = Number($("seek").value) / 1000;
  draw();
};
$("scene").onchange = () => {
  [$("title").value, $("line").value, $("color").value] =
    presets[$("scene").value];
  draw();
};
$("shape").onchange = () => {
  [canvas.width, canvas.height] = sizes[$("shape").value];
  draw();
};
for (const id of ["title", "line", "color", "length"]) $(id).oninput = draw;
$("still").onclick = () =>
  canvas.toBlob((blob) => {
    if (blob) download(blob, "png");
  });
$("export").onclick = video;
language();
draw();
requestAnimationFrame(loop);
