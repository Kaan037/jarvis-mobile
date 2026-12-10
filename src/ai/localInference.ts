import { initLlama } from "llama.rn";

type ChatRole = "system" | "user" | "assistant";
export type LocalChatMessage = { role: ChatRole; content: string };
type TokenHandler = (token: string) => void;

let llamaContext: Awaited<ReturnType<typeof initLlama>> | null = null;
let loadedModelPath: string | null = null;
let initialization: Promise<void> | null = null;

export function isLocalModelLoaded(): boolean {
  return llamaContext !== null;
}

export async function loadLocalModel(modelPath: string): Promise<void> {
  if (llamaContext && loadedModelPath === modelPath) return;
  if (initialization) return initialization;

  initialization = (async () => {
    if (llamaContext) {
      await llamaContext.release();
      llamaContext = null;
      loadedModelPath = null;
    }

    // CPU-first settings avoid assuming that a device has a compatible GPU backend.
    llamaContext = await initLlama({
      model: modelPath,
      n_ctx: 2048,
      n_batch: 256,
      n_gpu_layers: 0,
      use_mlock: false,
    });
    loadedModelPath = modelPath;
  })();

  try {
    await initialization;
  } catch (error) {
    llamaContext = null;
    loadedModelPath = null;
    throw error;
  } finally {
    initialization = null;
  }
}

export async function generateLocalReply(
  messages: LocalChatMessage[],
  onToken: TokenHandler
): Promise<string> {
  if (!llamaContext) {
    throw new Error("Önce yerel yapay zekâ modelini belleğe yüklemelisin.");
  }

  const result = await llamaContext.completion(
    {
      messages,
      n_predict: 256,
      temperature: 0.7,
      top_p: 0.9,
    },
    (data) => {
      if (data.token) onToken(data.token);
    }
  );

  return result.text.trim();
}

export async function unloadLocalModel(): Promise<void> {
  if (llamaContext) {
    await llamaContext.release();
    llamaContext = null;
    loadedModelPath = null;
  }
}
