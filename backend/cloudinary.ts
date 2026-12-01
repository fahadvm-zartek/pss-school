export class CloudinaryUploadError extends Error {}

export function createCloudinaryUploader(connection: string) {
  let config: URL;
  let credentials: string;
  try {
    config = new URL(connection);
    if (config.protocol !== 'cloudinary:' || !/^[a-z0-9_-]+$/i.test(config.hostname) || !config.username || !config.password) {
      throw new Error();
    }
    credentials = Buffer.from(`${decodeURIComponent(config.username)}:${decodeURIComponent(config.password)}`).toString('base64');
  } catch {
    throw new Error('Set CLOUDINARY_URL to the connection URL from your Cloudinary dashboard.');
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${config.hostname}/image/upload`;
  return async (file: Buffer, mime: string) => {
    const body = new FormData();
    body.set('file', new Blob([new Uint8Array(file)], { type: mime }));
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Basic ${credentials}` },
      body,
      redirect: 'error',
      signal: AbortSignal.timeout(30_000),
    });
    if (response.status === 401 || response.status === 403) {
      throw new CloudinaryUploadError('Cloudinary rejected the upload credentials. Check CLOUDINARY_URL in the backend environment.');
    }
    if (!response.ok) throw new CloudinaryUploadError(`Cloudinary rejected the image upload (HTTP ${response.status}).`);
    const result = await response.json();
    if (typeof result.secure_url !== 'string' || !result.secure_url.startsWith('https://')) {
      throw new Error('Cloudinary did not return a secure image URL.');
    }
    return result.secure_url;
  };
}
