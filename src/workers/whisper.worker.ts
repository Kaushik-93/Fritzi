import { env, pipeline, type AutomaticSpeechRecognitionPipeline } from '@huggingface/transformers'

/**
 * Web Worker running open-source Whisper Tiny (quantized ONNX/WASM)
 * for 100% client-side, zero-LLM German speech-to-text transcription.
 */

// Allow loading quantized weights from Hugging Face Hub once and caching in browser Cache API.
env.allowLocalModels = false
env.useBrowserCache = true

const MODEL_ID = 'Xenova/whisper-tiny'

let transcriberPromise: Promise<AutomaticSpeechRecognitionPipeline> | null = null

async function getTranscriber(): Promise<AutomaticSpeechRecognitionPipeline> {
  if (!transcriberPromise) {
    transcriberPromise = (async () => {
      const pipe = await pipeline('automatic-speech-recognition', MODEL_ID, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: (info: { status?: string; file?: string; progress?: number }) => {
          if (info.status === 'progress' && typeof info.progress === 'number') {
            self.postMessage({
              type: 'progress',
              file: info.file ?? '',
              progress: Math.round(info.progress),
            })
          }
        },
      })
      self.postMessage({ type: 'ready' })
      return pipe
    })()
  }
  return transcriberPromise
}

interface WorkerRequest {
  id: number
  type: 'preload' | 'transcribe'
  audio?: Float32Array
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { id, type, audio } = event.data

  if (type === 'preload') {
    try {
      await getTranscriber()
      self.postMessage({ id, type: 'preloaded' })
    } catch (err) {
      transcriberPromise = null
      self.postMessage({
        id,
        type: 'error',
        error: err instanceof Error ? err.message : 'Failed to load local German speech model.',
      })
    }
    return
  }

  if (type === 'transcribe' && audio) {
    try {
      const transcriber = await getTranscriber()
      const output = await transcriber(audio, {
        language: 'german',
        task: 'transcribe',
        chunk_length_s: 15,
        stride_length_s: 3,
      })

      const text = Array.isArray(output)
        ? output.map((item) => item.text).join(' ').trim()
        : (output.text ?? '').trim()

      self.postMessage({ id, type: 'result', text })
    } catch (err) {
      self.postMessage({
        id,
        type: 'error',
        error: err instanceof Error ? err.message : 'Local transcription failed.',
      })
    }
  }
}
