import { ArrowRight, ArrowLeft, X, BedDouble, Waves, Utensils, Wind } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useEnquiry } from "@/components/resort-shell";
import { type Room } from "@/lib/resort-data";

export function PageCover({
  image,
  eyebrow,
  title,
  description,
}: {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="hero page-cover">
      <img className="hero-image" src={image} alt={title} width={1800} height={900} />
      <div className="site-container hero-content">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
      </div>
    </section>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
export function RoomCard({ room, full = false }: { room: Room; full?: boolean }) {
  const enquire = useEnquiry();
  const [view, setView] = useState(false);
  return (
    <article className="room-card">
      <Button
        variant="gallery"
        className="block overflow-hidden"
        aria-label={`View ${room.name} photo`}
        onClick={() => setView(true)}
      >
        <img
          className="room-photo"
          src={room.image}
          alt={room.name}
          loading="lazy"
          width={600}
          height={400}
        />
      </Button>
      <div className="room-body">
        <span className="eyebrow">
          {room.category === "Cottages" ? "Your private retreat" : "Rest, beautifully"}
        </span>
        <h3 className="mt-3">{room.name}</h3>
        <p className="room-detail">Air-conditioned · Check-in 12 PM · Check-out 10 AM</p>
        {full && (
          <>
            {room.perHead ? (
              <p className="room-detail">Starts from ₹{room.perHead} per head</p>
            ) : (
              <p className="room-detail">
                {room.single && <>Single: ₹{room.single} · </>}Double: ₹{room.double}
                {room.extra && <> · Extra person: ₹{room.extra}</>}
              </p>
            )}
            {room.note && <p className="room-detail mt-2">{room.note}</p>}
          </>
        )}
        <div className="room-price">
          <div>
            <small>From </small>
            <strong>₹{room.perHead || room.single || room.double}</strong>
            <small> {room.perHead ? "/ head" : "/ night"}</small>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Enquire about ${room.name}`}
            onClick={() => enquire({ occasion: room.name })}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
      {view && (
        <PhotoViewer
          images={[{ image: room.image, title: room.name }]}
          start={0}
          onClose={() => setView(false)}
        />
      )}
    </article>
  );
}
export function Amenities() {
  return (
    <div className="feature-row">
      <span>
        <BedDouble /> Comfortable stays
      </span>
      <span>
        <Waves /> Swimming pool
      </span>
      <span>
        <Utensils /> Cafe & dining
      </span>
      <span>
        <Wind /> AC event halls
      </span>
    </div>
  );
}
export function OccasionBand() {
  const enquire = useEnquiry();
  return (
    <section className="occasion-band">
      <div className="site-container">
        <span className="eyebrow">Make moments. Keep memories.</span>
        <h2>Your occasion, our arrangement.</h2>
        <Button variant="gold" onClick={() => enquire({ occasion: "Wedding & reception" })}>
          Plan your celebration <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
export function PhotoViewer({
  images,
  start,
  onClose,
}: {
  images: { image: string; title: string }[];
  start: number;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const photo = images[index];
  if (!photo) return null;
  return (
    <dialog
      className="lightbox"
      ref={(el) => {
        ref.current = el;
        if (el && !el.open) el.showModal();
      }}
      onClose={onClose}
    >
      <div className="flex justify-end mb-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => ref.current?.close()}
          aria-label="Close photo"
        >
          <X />
        </Button>
      </div>
      <img src={photo.image} alt={photo.title} />
      <div className="lightbox-controls">
        <Button
          size="icon"
          variant="outline"
          aria-label="Previous photo"
          onClick={() => setIndex((i) => (i + images.length - 1) % images.length)}
        >
          <ArrowLeft />
        </Button>
        <span className="text-xs text-center">
          {photo.title} · {index + 1} / {images.length}
        </span>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next photo"
          onClick={() => setIndex((i) => (i + 1) % images.length)}
        >
          <ArrowRight />
        </Button>
      </div>
    </dialog>
  );
}
export function ImageTile({
  image,
  title,
  subtitle,
  to,
  action,
}: {
  image: string;
  title: string;
  subtitle: string;
  to: "/dining" | "/celebrations" | "/gallery";
  action: string;
}) {
  return (
    <article className="image-tile">
      <img
        className="cover-image"
        src={image}
        alt={title}
        loading="lazy"
        width={800}
        height={600}
      />
      <div className="tile-text">
        <span className="eyebrow">{subtitle}</span>
        <h3>{title}</h3>
        <Link to={to}>
          {action}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
