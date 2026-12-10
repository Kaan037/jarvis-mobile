import { Directory, File, Paths } from "expo-file-system";
import { STARTER_MODEL } from "./modelCatalog";

const modelDirectory = new Directory(Paths.document, "models");

export function getStarterModelFile(): File {
  return new File(modelDirectory, STARTER_MODEL.fileName);
}

export function isStarterModelDownloaded(): boolean {
  const file = getStarterModelFile();
  return file.exists && file.size > 0;
}

export async function downloadStarterModel(
  onProgress: (fraction: number | null) => void
): Promise<File> {
  if (!modelDirectory.exists) {
    modelDirectory.create({ intermediates: true, idempotent: true });
  }

  const destination = getStarterModelFile();
  if (destination.exists) destination.delete();

  const downloaded = await File.downloadFileAsync(
    STARTER_MODEL.url,
    destination,
    {
      idempotent: true,
      onProgress: ({ bytesWritten, totalBytes }) => {
        onProgress(totalBytes > 0 ? Math.min(1, bytesWritten / totalBytes) : null);
      },
    }
  );

  const actualHash = await downloaded.digest("sha256");
  if (actualHash.toLowerCase() !== STARTER_MODEL.sha256) {
    downloaded.delete();
    throw new Error("Model SHA-256 doğrulaması başarısız oldu. Dosya silindi.");
  }

  onProgress(1);
  return downloaded;
}

export function deleteStarterModel(): void {
  const file = getStarterModelFile();
  if (file.exists) file.delete();
}
