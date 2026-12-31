"use client";

import { useEffect, useRef } from "react";

class AmbientSound {
  private ctx: AudioContext | null = null;
  private nodes: OscillatorNode[] = [];
  private gain: GainNode | null = null;
  private playing = false;

  start() {
    if (this.playing) return;
    this.ctx = new AudioContext();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0.06;
    this.gain.connect(this.ctx.destination);

    [196.0, 246.94, 293.66].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const oscGain = this.ctx!.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      oscGain.gain.value = 0.12 / (i + 1);
      osc.connect(oscGain);
      oscGain.connect(this.gain!);
      osc.start();
      this.nodes.push(osc);
    });

    this.playing = true;
  }

  stop() {
    this.nodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // already stopped
      }
    });
    this.nodes = [];
    this.ctx?.close();
    this.ctx = null;
    this.gain = null;
    this.playing = false;
  }

  get isPlaying() {
    return this.playing;
  }
}

export function useAmbientSound() {
  const soundRef = useRef<AmbientSound | null>(null);

  useEffect(() => {
    soundRef.current = new AmbientSound();
    return () => soundRef.current?.stop();
  }, []);

  const toggle = (): boolean => {
    if (!soundRef.current) soundRef.current = new AmbientSound();
    const sound = soundRef.current;
    if (sound.isPlaying) {
      sound.stop();
      return false;
    }
    sound.start();
    return true;
  };

  return { toggle };
}
