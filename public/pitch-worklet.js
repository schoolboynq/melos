/* Melos offline AudioWorkletProcessor: 2048-sample ring buffer with 512-sample hop. */
class MelosPitchProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.bufferSize = 2048;
    this.hopSize = 512;
    this.buffer = new Float32Array(this.bufferSize);
    this.writeIdx = 0;
    this.samplesSinceEmit = 0;
  }

  process(inputs) {
    const input = inputs[0];
    if (!input || !input[0]) return true;
    const ch = input[0];
    for (let i = 0; i < ch.length; i++) {
      this.buffer[this.writeIdx] = ch[i];
      this.writeIdx = (this.writeIdx + 1) % this.bufferSize;
      this.samplesSinceEmit++;
      if (this.samplesSinceEmit >= this.hopSize) {
        this.samplesSinceEmit = 0;
        const frame = new Float32Array(this.bufferSize);
        const tailLen = this.bufferSize - this.writeIdx;
        frame.set(this.buffer.subarray(this.writeIdx), 0);
        frame.set(this.buffer.subarray(0, this.writeIdx), tailLen);
        this.port.postMessage(frame, [frame.buffer]);
      }
    }
    return true;
  }
}

registerProcessor('melos-pitch-processor', MelosPitchProcessor);
