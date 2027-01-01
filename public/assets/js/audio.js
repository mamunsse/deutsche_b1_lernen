// Reads listening scripts with the German voices of the device: one voice per speaker.
import { state, germanVoices, canSpeak } from "./lib.js";

const FEMALE = /anna|petra|hedda|katja|helena|marlene|vicki|amala|seraphina|female|frau|google deutsch/i;
const MALE = /stefan|markus|conrad|killian|florian|yannick|martin|viktor|hans|\bmale|mann/i;
const PITCH = { f1: 1.1, f2: 1.3, m1: 0.75, m2: 0.6 };
let run = 0; // increases on every start/stop, so old callbacks are ignored

function voiceFor(id) {
  const all = germanVoices();
  if (!all.length) return { voice: null, pitch: PITCH[id] };
  const list = all.filter((v) => (id[0] === "f" ? FEMALE : MALE).test(v.name));
  if (!list.length) return { voice: all[0], pitch: PITCH[id] };
  const voice = list[(Number(id[1]) - 1) % list.length];
  return { voice, pitch: list.length > 1 ? 1 : id[1] === "1" ? 1 : id[0] === "f" ? 1.2 : 0.85 };
}

export function stopScript() {
  run++;
  if (canSpeak()) speechSynthesis.cancel();
}

// onStart fires once when sound really begins; onEnd(ok) when finished or failed
export function playScript(lines, { onStart, onEnd } = {}) {
  stopScript();
  if (!canSpeak()) return onEnd?.(false);
  const id = run;
  // one utterance per sentence: long texts are cut off in some browsers
  const queue = lines.flatMap(([v, text]) => (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text]).map((t) => [v, t.trim()]));
  let started = false;
  const next = (i) => {
    if (id !== run) return;
    if (i >= queue.length) return onEnd?.(true);
    const [v, text] = queue[i];
    const u = new SpeechSynthesisUtterance(text);
    const { voice, pitch } = voiceFor(v);
    u.lang = "de-DE";
    u.rate = state.settings.rate;
    u.pitch = pitch;
    if (voice) u.voice = voice;
    u.onstart = () => {
      if (started || id !== run) return;
      started = true;
      onStart?.();
    };
    u.onend = () => {
      const pause = queue[i + 1] && queue[i + 1][0] !== v ? 450 : 120;
      setTimeout(() => next(i + 1), pause);
    };
    u.onerror = () => {
      if (id === run) onEnd?.(false);
    };
    speechSynthesis.speak(u);
  };
  next(0);
}
