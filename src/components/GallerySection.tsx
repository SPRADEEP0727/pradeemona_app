import { PhotoGallery } from "@/components/PhotoGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { wedding } from "@/lib/wedding";

export function GallerySection() {
  const hasPhotos = wedding.gallery.length > 0;
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-ink px-5 py-24 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="Moments we treasure"
          intro={hasPhotos ? undefined : "Our photographs will be shared here soon."}
        />
        {hasPhotos ? (
          <Reveal className="mt-16 sm:mt-20">
            <PhotoGallery photos={wedding.gallery} />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
