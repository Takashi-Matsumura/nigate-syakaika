import { useSyncExternalStore } from "react";

/** 聞き取りやすい声。端末によって入っているものがちがうので、上から順にさがす */
const GOOD_VOICES = [/^Google US English/, /Microsoft (Aria|Jenny|Ava).*Online/, /^Samantha/, /^Ava/, /^Allison/, /Microsoft (Aria|Jenny|Zira)/];

const synth = () => (typeof speechSynthesis === "undefined" ? null : speechSynthesis);

function findVoice(): SpeechSynthesisVoice | null {
  // Android では en_US と書かれることがある
  const voices = synth()?.getVoices().filter(({ lang }) => /^en([-_]|$)/i.test(lang)) ?? [];
  const american = voices.filter(({ lang }) => /^en[-_]US/i.test(lang));
  for (const good of GOOD_VOICES) {
    const voice = american.find(({ name }) => good.test(name));
    if (voice) return voice;
  }
  return american.find((v) => v.default) ?? american[0] ?? voices[0] ?? null;
}

/** 読み上げの速さ。添字0が1年生、最後が中学生。1 がふつうの速さ */
const RATES = [0.55, 0.6, 0.65, 0.7, 0.8, 0.9, 1];

export const rateFor = (grade: number) => RATES[grade - 1] ?? 1;

/** 英語を、学年に合わせた速さで読み上げる。前の声がまだ続いていれば、止めてから */
export function speak(text: string, grade: number) {
  const engine = synth();
  const voice = findVoice();
  if (!engine || !voice) return;
  engine.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang.replace("_", "-");
  utterance.rate = rateFor(grade);
  engine.speak(utterance);
}

export const stopSpeaking = () => synth()?.cancel();

function subscribe(onChange: () => void) {
  // 声の一覧は、ページを開いてから少しおくれて届く
  const engine = synth();
  engine?.addEventListener?.("voiceschanged", onChange);
  return () => engine?.removeEventListener?.("voiceschanged", onChange);
}

/** この端末に英語の声があるか */
export const useCanSpeak = () => useSyncExternalStore(subscribe, () => findVoice() !== null, () => false);
