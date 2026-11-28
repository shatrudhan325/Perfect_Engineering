import manifest from "./image-manifest.json";

export type ImageKey = keyof typeof manifest;
export type ImageAsset = {
  filename: string | null;
  original: string;
  sourcePage: number;
  category: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  verificationStatus: string;
};

export function getImage(key: ImageKey): ImageAsset & { filename: string } {
  const asset = manifest[key];
  if (!asset.filename) throw new Error(`Image ${key} is not approved for site display`);
  return { ...asset, filename: asset.filename };
}
