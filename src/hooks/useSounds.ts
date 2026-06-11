import { useCallback, useEffect, useRef, useState } from "react";
import type { SoundControls } from "../types";

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export function useSounds(): SoundControls {
  const [muted, setMuted] = useState(true);

  const audioContextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientIntervalRef = useRef<number | null>(null);
  const tickIntervalRef = useRef<number | null>(null);

  const initAudio = useCallback(() => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioContextRef.current) {
      const context = new AudioContextClass();
      const gain = context.createGain();
      gain.gain.value = muted ? 0 : 0.08;
      gain.connect(context.destination);

      audioContextRef.current = context;
      masterGainRef.current = gain;
    }

    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume();
    }
  }, [muted]);

  const playTone = useCallback(
    (
      frequency: number,
      duration: number,
      type: OscillatorType = "sine",
      volume = 0.05,
      when = 0,
    ) => {
      if (!audioContextRef.current || !masterGainRef.current) return;

      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime + when);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime + when);
      gain.gain.exponentialRampToValueAtTime(
        volume,
        ctx.currentTime + when + 0.01,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + when + duration,
      );

      osc.connect(gain);
      gain.connect(masterGainRef.current);

      osc.start(ctx.currentTime + when);
      osc.stop(ctx.currentTime + when + duration + 0.02);
    },
    [],
  );

  const stopAmbient = useCallback(() => {
    if (ambientIntervalRef.current) {
      window.clearInterval(ambientIntervalRef.current);
      ambientIntervalRef.current = null;
    }
  }, []);

  const startAmbient = useCallback(() => {
    if (muted) return;
    initAudio();
    stopAmbient();

    const progression = [220, 277.18, 329.63, 392, 329.63, 277.18];
    let step = 0;

    const playAmbientChord = () => {
      const root = progression[step % progression.length];
      playTone(root, 0.7, "triangle", 0.03, 0);
      playTone(root * 2, 0.35, "sine", 0.012, 0.08);
      step += 1;
    };

    playAmbientChord();
    ambientIntervalRef.current = window.setInterval(playAmbientChord, 900);
  }, [initAudio, muted, playTone, stopAmbient]);

  const startSpinTick = useCallback(() => {
    initAudio();
    if (tickIntervalRef.current) {
      window.clearInterval(tickIntervalRef.current);
    }

    tickIntervalRef.current = window.setInterval(() => {
      if (!muted) {
        playTone(1500, 0.03, "square", 0.018);
      }
    }, 85);
  }, [initAudio, muted, playTone]);

  const stopSpinTick = useCallback(() => {
    if (tickIntervalRef.current) {
      window.clearInterval(tickIntervalRef.current);
      tickIntervalRef.current = null;
    }
  }, []);

  const playWin = useCallback(() => {
    initAudio();
    if (muted) return;

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      playTone(freq, 0.22, "triangle", 0.05, index * 0.1);
    });
  }, [initAudio, muted, playTone]);

  const toggleMute = useCallback(() => {
    initAudio();
    setMuted((prev) => !prev);
  }, [initAudio]);

  useEffect(() => {
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = muted ? 0 : 0.08;
    }

    if (muted) {
      stopAmbient();
    } else {
      startAmbient();
    }
  }, [muted, startAmbient, stopAmbient]);

  useEffect(() => {
    return () => {
      stopAmbient();
      stopSpinTick();
    };
  }, [stopAmbient, stopSpinTick]);

  return {
    muted,
    toggleMute,
    initAudio,
    startSpinTick,
    stopSpinTick,
    playWin,
  };
}
