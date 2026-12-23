import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, ArrowRight, BookOpen, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageCover, SectionHeading, PhotoViewer } from "@/components/resort-ui";
import { photos, venues, gallery, pageHead } from "@/lib/resort-data";
export const Route = createFileRoute("/dining")({
  head: () =>
    pageHead(
      "Rasana Bilas Restaurant & Vintage Cafe",
      "Dine at Vila’s Rasana Bilas multicuisine restaurant and Vintage Cafe in Berhampore. View original menus, download PDFs and explore the cafe garden and floating canopy.",
    ),
  component: DiningPage,
});
function DiningPage() {
  const [active, setActive] = useState(0);
  const [menu, setMenu] = useState(false);
  const [photo, setPhoto] = useState<number | null>(null);
  const venue = venues[active] || venues[0];
  const images = gallery.filter((g) => g.category === "Dining");
  if (!venue) return null;
  return (
    <>
      <PageCover
        image={photos.dining}
        eyebrow="A taste of Vila's"
        title="Savour the moment."
        description="A memorable meal. An unhurried coffee. Always better together."
      />
      <section className="section">
        <div className="site-container">
          <div className="filter-row" role="tablist" aria-label="Dining venues">
            {venues.map((v, i) => (
              <Button
                key={v.name}
                role="tab"
                aria-selected={active === i}
                variant={active === i ? "resort" : "outline"}
                onClick={() => setActive(i)}
              >
                {v.name}
              </Button>
            ))}
          </div>
          <div className="intro-grid">
            <div>
              <span className="eyebrow">{venue.subtitle}</span>
              <h2>{venue.name}</h2>
              <p className="section-copy">{venue.description}</p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Button variant="resort" onClick={() => setMenu(true)}>
                  <BookOpen /> View menu
                </Button>
                <Button variant="outline" asChild>
                  <a href={venue.menu} download target="_blank" rel="noreferrer">
                    <Download /> Download menu
                  </a>
                </Button>
              </div>
              <Button variant="link" className="px-0 mt-5" asChild>
                <a href="tel:+919046258702">
                  <Phone /> Reserve a table: +91 9046258702
                </a>
              </Button>
            </div>
            <img
              className="intro-photo"
              src={venue.image}
              alt={venue.name}
              width={900}
              height={650}
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-container">
          <SectionHeading
            eyebrow="Find your favourite corner"
            title="Spaces with a little personality."
          />
          <div className="gallery-grid">
            {images.map((g, i) => (
              <Button
                key={g.title}
                variant="gallery"
                className="gallery-item"
                aria-label={`View ${g.title}`}
                onClick={() => setPhoto(i)}
              >
                <img src={g.image} alt={g.title} loading="lazy" width={700} height={500} />
                <span>{g.title}</span>
              </Button>
            ))}
          </div>
        </div>
      </section>
      {menu && (
        <PhotoViewer
          images={venue.pages.map((image, i) => ({
            image,
            title: `${venue.name} menu · page ${i + 1}`,
          }))}
          start={0}
          onClose={() => setMenu(false)}
        />
      )}
      {photo !== null && (
        <PhotoViewer images={images} start={photo} onClose={() => setPhoto(null)} />
      )}
    </>
  );
}
