// Web Audio API ambient wedding sitar/drone synthesizer for immersive background mood
class AmbientSitarPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private oscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;
  private intervalId: any = null;

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  private start() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      this.ctx = new AudioContextClass();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);
      this.gainNode.connect(this.ctx.destination);

      // Root, Fifth, Octave in Indian Classical style (e.g. Sa, Pa, Sa)
      // Frequencies for C# minor / Indian Raag aesthetic: 138.59 (C#3), 207.65 (G#3), 277.18 (C#4), 415.30 (G#4)
      const baseFreqs = [138.59, 207.65, 277.18, 415.30];

      baseFreqs.forEach((freq, i) => {
        if (!this.ctx || !this.gainNode) return;
        const osc = this.ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        const individualGain = this.ctx.createGain();
        individualGain.gain.setValueAtTime(0.05 / (i + 1), this.ctx.currentTime);
        
        osc.connect(individualGain);
        individualGain.connect(this.gainNode);
        osc.start();
        this.oscillators.push(osc);
      });

      this.isPlaying = true;
    } catch (e) {
      console.error("Audio playback error:", e);
      this.isPlaying = false;
    }
  }

  private stop() {
    try {
      if (this.gainNode && this.ctx) {
        this.gainNode.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 1);
        setTimeout(() => {
          this.oscillators.forEach(osc => {
            try { osc.stop(); } catch(e){}
          });
          this.oscillators = [];
          if (this.ctx && this.ctx.state !== 'closed') {
            this.ctx.close();
          }
          this.ctx = null;
          this.isPlaying = false;
        }, 1000);
      } else {
        this.oscillators.forEach(osc => {
          try { osc.stop(); } catch(e){}
        });
        this.oscillators = [];
        this.isPlaying = false;
      }
    } catch(e) {
      this.isPlaying = false;
    }
  }
}

export const ambientAudio = new AmbientSitarPlayer();
