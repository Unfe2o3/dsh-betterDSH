// Generate the original completion chime served by host/completion.js.
// It is a short, gently decaying two-note chime (a perfect fifth) in mono PCM.
// Usage: node scripts/make-completion-sound.mjs
//        (or with DSH's Electron Node: ELECTRON_RUN_AS_NODE=1 <dsh-node> scripts/make-completion-sound.mjs)

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const target = join(root, 'assets', 'completion-chime.wav')
const sampleRate = 44100
const duration = 0.72
const frameCount = Math.floor(sampleRate * duration)
const mix = new Float64Array(frameCount)

function addNote(startSeconds, frequency, noteDuration, gain) {
  const start = Math.floor(startSeconds * sampleRate)
  const length = Math.floor(noteDuration * sampleRate)
  for (let index = 0; index < length && start + index < frameCount; index += 1) {
    const time = index / sampleRate
    const attack = Math.min(1, time / 0.008)
    const release = Math.min(1, (noteDuration - time) / 0.055)
    const decay = Math.exp(-time * 6.8)
    const phase = 2 * Math.PI * frequency * time
    const bellTimbre = Math.sin(phase) + 0.26 * Math.sin(phase * 2) + 0.07 * Math.sin(phase * 3)
    mix[start + index] += gain * attack * decay * release * bellTimbre
  }
}

// A warm rising fifth: A5 followed by E6, with the second note overlapping.
addNote(0, 880.0, 0.40, 0.50)
addNote(0.15, 1318.51, 0.55, 0.48)

let peak = 0
for (const value of mix) peak = Math.max(peak, Math.abs(value))
const scale = peak > 0 ? 0.72 / peak : 1

const dataBytes = frameCount * 2
const wav = Buffer.alloc(44 + dataBytes)
wav.write('RIFF', 0, 'ascii')
wav.writeUInt32LE(36 + dataBytes, 4)
wav.write('WAVE', 8, 'ascii')
wav.write('fmt ', 12, 'ascii')
wav.writeUInt32LE(16, 16)
wav.writeUInt16LE(1, 20) // PCM
wav.writeUInt16LE(1, 22) // mono
wav.writeUInt32LE(sampleRate, 24)
wav.writeUInt32LE(sampleRate * 2, 28)
wav.writeUInt16LE(2, 32)
wav.writeUInt16LE(16, 34)
wav.write('data', 36, 'ascii')
wav.writeUInt32LE(dataBytes, 40)

for (let index = 0; index < frameCount; index += 1) {
  // A tiny fade at the very end avoids a click when some players stop early.
  const tail = Math.min(1, (frameCount - 1 - index) / (sampleRate * 0.02))
  const value = Math.max(-1, Math.min(1, mix[index] * scale * tail))
  wav.writeInt16LE(Math.round(value * 32767), 44 + index * 2)
}

mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, wav)
console.log(`wrote ${target} (${wav.length} bytes, ${duration.toFixed(2)}s, ${sampleRate} Hz mono PCM16)`)
