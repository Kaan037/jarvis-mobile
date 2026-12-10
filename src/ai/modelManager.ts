import * as FileSystem from "expo-file-system/legacy";
import { File } from "expo-file-system";
import { sha256 } from "js-sha256";
import { STARTER_MODEL } from "./modelCatalog";

const modelDirectory = `${FileSystem.documentDirectory}models/`;
const modelUri = `${modelDirectory}${STARTER_MODEL.fileName}`;

export async function isStarterModelDownloaded(): Promise<boolean> {
  const info = await FileSystem.getInfoAsync(modelUri);
  return info.exists && (info.size ?? 0) > 0;
}

async function calculateSha256(uri: string, size: number): Promise<string> {
  const file = new File(uri);
  const handle = file.open();
  const hash = sha256.create();
  let processed = 0;
  try {
    while (processed < size) {
      const chunk = await handle.readBytes(Math.min(1024 * 1024, size - processed));
      if (chunk.length === 0) break;
      hash.update(chunk);
      processed += chunk.length;
    }
  } finally {
    handle.close();
  }
  if (processed !== size) throw new Error("Model dosyası tam okunamadı.");
  return hash.hex();
}

export async function downloadStarterModel(
  onProgress: (fraction: number | null) => void
): Promise<string> {
  if (!FileSystem.documentDirectory) {
    throw new Error("Cihazın belge depolama alanına erişilemiyor.");
  }
  await FileSystem.makeDirectoryAsync(modelDirectory, { intermediates: true });
  const existing = await FileSystem.getInfoAsync(modelUri);
  if (existing.exists) await FileSystem.deleteAsync(modelUri, { idempotent: true });

  const task = FileSystem.createDownloadResumable(
    STARTER_MODEL.url,
    modelUri,
    {},
    ({ totalBytesWritten, totalBytesExpectedToWrite }) => {
      onProgress(
        totalBytesExpectedToWrite > 0
          ? Math.min(1, totalBytesWritten / totalBytesExpectedToWrite)
          : null
      );
    }
  );

  const result = await task.downloadAsync();
  if (!result?.uri) throw new Error("Model indirme işlemi tamamlanamadı.");

  const info = await FileSystem.getInfoAsync(result.uri);
  if (!info.exists || !info.size) throw new Error("İndirilen model dosyası bulunamadı.");

  const actualHash = await calculateSha256(result.uri, info.size);
  if (actualHash.toLowerCase() !== STARTER_MODEL.sha256) {
    await FileSystem.deleteAsync(result.uri, { idempotent: true });
    throw new Error("Model SHA-256 doğrulaması başarısız oldu. Dosya silindi.");
  }

  onProgress(1);
  return result.uri;
}

export async function deleteStarterModel(): Promise<void> {
  await FileSystem.deleteAsync(modelUri, { idempotent: true });
}


export function getStarterModelUri(): string {
  return modelUri;
}
