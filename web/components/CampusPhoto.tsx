import Image from "next/image";
import type { Photo } from "@/lib/data";

// A campus photo with its credit. Free-licence photos must name the
// photographer and licence right beside the image.
export function CampusPhoto({ photo, preload = false }: { photo: Photo; preload?: boolean }) {
  return (
    <figure className="campus">
      <Image
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        sizes="(max-width: 1080px) 100vw, 1040px"
        preload={preload}
      />
      <figcaption className="small muted">
        {photo.alt}. Foto: <a href={photo.page} target="_blank" rel="noopener">{photo.artist}</a>,{" "}
        {photo.licenseUrl ? <a href={photo.licenseUrl} target="_blank" rel="noopener">{photo.license}</a> : photo.license}, Wikimedia Commons.
      </figcaption>
    </figure>
  );
}

// A small cropped thumbnail for lists. The credit sits on the study page.
export function CampusThumb({ photo }: { photo: Photo }) {
  return (
    <Image className="campus-thumb" src={photo.src} width={96} height={72} alt="" sizes="96px" />
  );
}
