/**
 * Client-side controller for the local Whisper Tiny Web Worker.
 * Decodes recorded microphone Blobs to 16 kHz mono Float32 PCM and transcribes
 * spoken German completely inside the browser — no cloud speech API or LLM required.
 */

type ProgressListener = (progress: number, file: string) => void

interface PendingJob {
  resolve: (text: string) => void
  reject: (err: Error) => void
}

let workerInstance: Worker | null = null
let nextJobId = 1
let modelReady = false
const pendingJobs = new Map<number, PendingJob>()
const progressListeners = new Set<ProgressListener>()

function getWorker(): Worker {
  if (!workerInstance) {
    workerInstance = new Worker(new URL('../workers/whisper.worker.ts', import.meta.url), {
      type: 'module',
    })

    workerInstance.onmessage = (
      event: MessageEvent<{
        id?: number
        type: 'progress' | 'ready' | 'preloaded' | 'result' | 'error'
        progress?: number
        file?: string
        text?: string
        error?: string
      }>,
    ) => {
      const msg = event.data

      if (msg.type === 'progress' && typeof msg.progress === 'number') {
        progressListeners.forEach((cb) => cb(msg.progress!, msg.file ?? ''))
        return
      }

      if (msg.type === 'ready') {
        modelReady = true
        progressListeners.forEach((cb) => cb(100, ''))
        return
      }

      if (typeof msg.id === 'number') {
        const job = pendingJobs.get(msg.id)
        if (!job) return
        pendingJobs.delete(msg.id)

        if (msg.type === 'result') {
          job.resolve(msg.text ?? '')
        } else if (msg.type === 'preloaded') {
          job.resolve('')
        } else if (msg.type === 'error') {
          job.reject(new Error(msg.error ?? 'Whisper worker error'))
        }
      }
    }
  }

  return workerInstance
}

/** Returns true once Whisper Tiny has finished loading in this session. */
export function isLocalWhisperReady(): boolean {
  return modelReady
}

/** Subscribes to model download progress updates (0–100). */
export function onWhisperProgress(listener: ProgressListener): () => void {
  progressListeners.add(listener)
  return () => progressListeners.delete(listener)
}

/**
 * Decodes any browser-recorded audio Blob (webm/ogg/mp4) into 16 kHz mono Float32Array PCM,
 * which is the exact sample rate Whisper expects.
 */
async function decodeBlobTo16kMono(blob: Blob): Promise<Float32Array> {
  const arrayBuffer = await blob.arrayBuffer()
  const decodeCtx = new AudioContext()
  try {
    const decoded = await decodeCtx.decodeAudioData(arrayBuffer)
    const targetRate = 16000
    const frameCount = Math.max(1, Math.ceil(decoded.duration * targetRate))
    const offlineCtx = new OfflineAudioContext(1, frameCount, targetRate)

    const source = offlineCtx.createBufferSource()
    source.buffer = decoded
    source.connect(offlineCtx.destination)
    source.start(0)

    const rendered = await offlineCtx.startRendering()
    return rendered.getChannelData(0)
  } finally {
    if (decodeCtx.state !== 'closed') {
      await decodeCtx.close()
    }
  }
}

/**
 * Transcribes a recorded German audio Blob locally using Whisper Tiny in a Web Worker.
 */
export async function transcribeGermanOffline(blob: Blob): Promise<string> {
  const pcm16k = await decodeBlobTo16kMono(blob)
  const worker = getWorker()
  const id = nextJobId++

  return new Promise<string>((resolve, reject) => {
    pendingJobs.set(id, { resolve, reject })
    // Transfer the underlying Float32Array buffer for zero-copy speed
    worker.postMessage({ id, type: 'transcribe', audio: pcm16k }, [pcm16k.buffer])
  })
}
