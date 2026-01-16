// lib/azure-storage.ts
import { BlobServiceClient } from '@azure/storage-blob';

export async function uploadToBlob(file: Buffer, fileName: string) {
  const blobService = BlobServiceClient.fromConnectionString(
    import.meta.env.AZURE_STORAGE_CONNECTION_STRING
  );
  const container = blobService.getContainerClient('your-container-name');
  const blob = container.getBlockBlobClient(fileName);

  await blob.upload(file, file.length);
  return `https://joonheeahana.com/${fileName}`;
}