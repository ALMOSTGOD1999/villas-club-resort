import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, ArrowLeft, MapPin, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEnquiry } from "@/components/resort-shell";
import {
  Amenities,
  ImageTile,
  OccasionBand,
  RoomCard,
  SectionHeading,
} from "@/components/resort-ui";
import { photos, rooms, pageHead } from "@/lib/resort-data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Stay, Dine & Celebrate in Berhampore",
      "Discover Vila's Club Resort in Berhampore: comfortable rooms, cottages, swimming pool, Vintage Cafe, Rasana Bilas restaurant and memorable celebrations.",
    ),
  component: Index,
});
function Index() {
  const enquire = useEnquiry();
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      image: photos.building,
      eyebrow: "A little escape. A lasting memory.",
      title: <>Vila's Club Resort</>,
      sub: "Where every stay becomes a story.",
      copy: "Slow down by the pool, savour a little something, and celebrate the moments that matter. Your retreat in Berhampore awaits.",
    },
    {
      image: photos.pool,
      eyebrow: "Comfort, class & calmness",
      title: <>Your waterside escape</>,
      sub: "at Vila's Club Resort.",
      copy: "A refreshing dip. A peaceful afternoon. A stay that feels a little further from the everyday.",
    },
    {
      image: photos.dining,
      eyebrow: "Good food. Great company.",
      title: <>Dine at Vila's Club</>,
      sub: "A table for your memories.",
      copy: "Discover Vila's Rasana Bilas multicuisine restaurant and the favourite corners of Vintage Cafe.",
    },
  ];
  useEffect(() => {
    const timer = window.setInterval(() => setSlide((i) => (i + 1) % 3), 7000);
    return () => window.clearInterval(timer);
  }, []);
  const current = slides[slide] || slides[0];
  const today = new Date().toISOString().slice(0, 10);
  const [arrival, setArrival] = useState("");
  function reserve(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    enquire({
      arrival: String(data.get("arrival")),
      departure: String(data.get("departure")),
      guests: String(data.get("guests")),
    });
  }
  if (!current) return null;
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={current.image}
          alt="Vila's Club Resort and swimming pool in Berhampore"
          width={1800}
          height={1100}
          fetchPriority="high"
        />
        <div className="site-container hero-content">
          <span className="eyebrow">{current.eyebrow}</span>
          <h1>
            {current.title}
            <br />
            <em>{current.sub}</em>
          </h1>
          <p className="hero-description">{current.copy}</p>
          <div className="hero-actions">
            <Button variant="gold" asChild>
              <Link to="/stay">
                Explore your stay <ArrowRight />
              </Link>
            </Button>
            <Button variant="hero" asChild>
              <Link to="/celebrations">
                Celebrate with us <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="site-container">
            <span className="flex items-center gap-2">
              <MapPin className="size-3" /> Chaltia, Berhampore · West Bengal
            </span>
            <div className="slide-nav">
              <span>0{slide + 1}</span>
              <span className="slide-line" />
              <span>03</span>
              <Button
                variant="hero"
                size="icon"
                aria-label="Previous resort slide"
                onClick={() => setSlide((i) => (i + 2) % 3)}
              >
                <ArrowLeft />
              </Button>
              <Button
                variant="hero"
                size="icon"
                aria-label="Next resort slide"
                onClick={() => setSlide((i) => (i + 1) % 3)}
              >
                <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </section>
      <form className="site-container booking-bar" onSubmit={reserve}>
        <div className="booking-intro">
          <span className="eyebrow">Your next escape</span>
          <h3 className="text-2xl mt-1">Make yourself at home.</h3>
        </div>
        <label className="booking-field">
          Check-in
          <input
            aria-label="Check-in"
            required
            name="arrival"
            type="date"
            min={today}
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
          />
        </label>
        <label className="booking-field">
          Check-out
          <input
            aria-label="Check-out"
            required
            name="departure"
            type="date"
            min={arrival || today}
          />
        </label>
        <label className="booking-field">
          Guests
          <select name="guests" aria-label="Guests">
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5+ guests</option>
          </select>
        </label>
        <Button variant="resort" type="submit">
          Enquire for a stay <ArrowRight />
        </Button>
      </form>
      <section className="pickup-band">
        <div className="site-container">
          <h2>Complementary pick up and drop</h2>
          <p className="pickup-note">
            * Pick up and drop is available from Berhampore Court station, Khagraghat Road Station
            and Mohona Busstand
          </p>
        </div>
        <div className="pickup-road" aria-hidden="true">
          <span className="pickup-car">
            <svg viewBox="0 0 160 60">
              <rect x="8" y="30" width="144" height="16" rx="7" fill="var(--primary)" />
              <path d="M48 30 L62 14 H104 L118 30 Z" fill="var(--primary)" />
              <path d="M55 29 L66 17 H81 V29 Z" fill="var(--background)" opacity="0.92" />
              <path d="M85 17 H101 L112 29 H85 Z" fill="var(--background)" opacity="0.92" />
              <rect x="146" y="33" width="6" height="6" rx="2" fill="var(--background)" />
              <g className="car-wheel">
                <circle cx="44" cy="46" r="12" fill="var(--accent-foreground)" />
                <path
                  d="M44 34 V58 M32 46 H56"
                  stroke="var(--background)"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="44" cy="46" r="4.5" fill="var(--background)" />
              </g>
              <g className="car-wheel">
                <circle cx="118" cy="46" r="12" fill="var(--accent-foreground)" />
                <path
                  d="M118 34 V58 M106 46 H130"
                  stroke="var(--background)"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="118" cy="46" r="4.5" fill="var(--background)" />
              </g>
            </svg>
          </span>
        </div>
      </section>
      <section className="section">
        <div className="site-container intro-grid">
          <div>
            <span className="eyebrow">Welcome to Vila's Club Resort</span>
            <h2>
              A world away.
              <br />
              Closer than you think.
            </h2>
            <p className="section-copy">
              Tucked away in Chaltia, Berhampore, Vila's Club Resort brings together comfortable
              stays, relaxed dining and beautiful celebrations. Come for a weekend. Gather for an
              occasion. Leave with a little more than memories.
            </p>
            <Amenities />
          </div>
          <img
            className="intro-photo"
            src={photos.pool}
            alt="The resort's swimming pool beside the water"
            loading="lazy"
            width={800}
            height={550}
          />
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-container">
          <SectionHeading eyebrow="Stay a little longer" title="Find your kind of comfort.">
            <Button asChild variant="link">
              <Link to="/stay">
                All rooms & cottages <ArrowRight />
              </Link>
            </Button>
          </SectionHeading>
          <div className="card-grid">
            {[rooms[2], rooms[3], rooms[5]]
              .filter((r): r is NonNullable<typeof r> => Boolean(r))
              .map((room) => (
                <RoomCard key={room.name} room={room} />
              ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-container">
          <SectionHeading eyebrow="Taste the good life" title="Good food. Beautiful company.">
            <p className="section-copy">From a leisurely coffee to a meal worth gathering for.</p>
          </SectionHeading>
          <div className="two-grid">
            <ImageTile
              image={photos.cafe}
              title="Vintage Cafe"
              subtitle="Conversations over coffee"
              to="/dining"
              action="Discover the cafe & menu"
            />
            <ImageTile
              image={photos.dining}
              title="Vila's Rasana Bilas"
              subtitle="Multicuisine restaurant"
              to="/dining"
              action="Explore dining & menu"
            />
          </div>
        </div>
      </section>
      <OccasionBand />
      <section className="section">
        <div className="site-container">
          <SectionHeading
            eyebrow="Made for coming together"
            title="Every occasion, thoughtfully arranged."
          >
            <Button variant="link" asChild>
              <Link to="/celebrations">
                Explore our event spaces <ArrowRight />
              </Link>
            </Button>
          </SectionHeading>
          <div className="two-grid">
            <ImageTile
              image={photos.hall}
              title="Weddings & receptions"
              subtitle="Your beautiful beginning"
              to="/celebrations"
              action="Plan your special day"
            />
            <ImageTile
              image={photos.corporate}
              title="Corporate gatherings"
              subtitle="Meet. Connect. Achieve."
              to="/celebrations"
              action="Discover the meeting hall"
            />
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-container">
          <SectionHeading eyebrow="A glimpse of Vila's" title="Picture yourself here.">
            <Button variant="link" asChild>
              <Link to="/gallery">
                View the gallery <ArrowRight />
              </Link>
            </Button>
          </SectionHeading>
          <div className="card-grid">
            {[
              { image: photos.building, title: "Our resort" },
              { image: photos.pool, title: "Poolside moments" },
              { image: photos.reception, title: "A warm welcome" },
            ].map((p) => (
              <ImageTile
                key={p.title}
                image={p.image}
                title={p.title}
                subtitle="Berhampore, West Bengal"
                to="/gallery"
                action="Take a closer look"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
