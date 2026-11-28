import Image, { type ImageProps } from "next/image";
import { getImage, type ImageKey } from "@/data/images";

type PhotoProps = Omit<ImageProps, "src" | "alt" | "width" | "height"> & {
  asset: ImageKey;
  alt?: string;
};

export function Photo({ asset, alt, fill, ...props }: PhotoProps) {
  const image = getImage(asset);
  return (
    <Image
      src={image.filename}
      alt={alt ?? image.alt}
      {...(fill ? { fill: true } : { width: image.width, height: image.height })}
      {...props}
    />
  );
}
