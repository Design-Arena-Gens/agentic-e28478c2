"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type Example = {
  title: string;
  phrase: string;
  translation: string;
};

type ToneNote = {
  label: string;
  tone: string;
  description: string;
};

const examples: Example[] = [
  {
    title: "Warm greeting",
    phrase: "你好！今天过得怎么样？",
    translation: "Hello! How is your day going?",
  },
  {
    title: "Polite introduction",
    phrase: "你好，我叫李华。",
    translation: "Hello, my name is Li Hua.",
  },
  {
    title: "Friendly check-in",
    phrase: "你好啊，好久不见！",
    translation: "Hello there, long time no see!",
  },
];

const toneNotes: ToneNote[] = [
  {
    label: "你 (nǐ)",
    tone: "Third tone · falling-rising",
    description:
      "Start mid, dive down, then rise — imagine saying “uh-huh” thoughtfully.",
  },
  {
    label: "好 (hǎo)",
    tone: "Third tone · falling-rising",
    description:
      "Match the same shape as nǐ. Link the syllables smoothly for natural flow.",
  },
  {
    label: "Phrase rhythm",
    tone: "Half-third + full third",
    description:
      "In daily speech, the first third tone often dips quickly (“ni”), then the second completes the full curve (“hǎo”).",
  },
];

const learningSteps: string[] = [
  "Break it into two beats: nǐ · hǎo.",
  "Stretch each syllable and trace the tone curve with your hand.",
  "Pair the sound with a smile — Mandarin greetings lean friendly.",
  "Practice with a mirror to sync your mouth shape and tone flow.",
  "Reuse it throughout the day: message a friend with “你好” right now.",
];

export default function Home() {
  const [currentExample, setCurrentExample] = useState(0);
  const speechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.speechSynthesis.getVoices === "function";

  const activeExample = useMemo(
    () => examples[currentExample],
    [currentExample],
  );

  const cycleExample = () => {
    setCurrentExample((prev) => (prev + 1) % examples.length);
  };

  const handleSpeak = () => {
    if (!speechSupported) {
      return;
    }

    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance("你好");
    utterance.lang = "zh-CN";
    utterance.pitch = 1;
    utterance.rate = 0.9;
    synth.cancel();
    synth.speak(utterance);
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.greetingCard}>
            <span className={styles.badge}>每日问候 · Daily hello</span>
            <div className={styles.characters}>
              <span className={styles.character}>你</span>
              <span className={styles.character}>好</span>
            </div>
            <p className={styles.pinyin}>nǐ hǎo</p>
            <p className={styles.definition}>
              A warm hello in Mandarin Chinese.
            </p>
            <div className={styles.actions}>
              <button
                type="button"
                onClick={handleSpeak}
                disabled={!speechSupported}
                className={styles.actionButton}
              >
                <span aria-hidden>🔊</span>
                {speechSupported ? "Play pronunciation" : "Audio unavailable"}
              </button>
              <button
                type="button"
                onClick={cycleExample}
                className={styles.actionButton}
              >
                <span aria-hidden>🔁</span>
                Show another example
              </button>
            </div>
          </div>
          <div className={styles.exampleCard}>
            <h2>{activeExample.title}</h2>
            <p className={styles.examplePhrase}>{activeExample.phrase}</p>
            <p className={styles.exampleTranslation}>
              {activeExample.translation}
            </p>
          </div>
        </section>

        <section className={styles.details}>
          <div className={styles.tonePanel}>
            <h3>Understand the tones</h3>
            <ul className={styles.toneList}>
              {toneNotes.map((note) => (
                <li key={note.label} className={styles.toneItem}>
                  <span className={styles.toneLabel}>{note.label}</span>
                  <span className={styles.toneName}>{note.tone}</span>
                  <p className={styles.toneDescription}>{note.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.practicePanel}>
            <h3>Practice it today</h3>
            <ol className={styles.stepList}>
              {learningSteps.map((step) => (
                <li key={step} className={styles.stepItem}>
                  {step}
                </li>
              ))}
            </ol>
            <p className={styles.tip}>
              Tip: add a light “啊” — “你好啊” — to sound extra friendly with close
              friends.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
