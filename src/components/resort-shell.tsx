import { Link } from "@tanstack/react-router";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Menu,
  X,
  Phone,
  MapPin,
  Mail,
  Instagram,
  Play,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventScenes, navigation, photos, resort } from "@/lib/resort-data";

type EnquiryDetails = { occasion?: string; arrival?: string; departure?: string; guests?: string };
const EnquiryContext = createContext<(details?: EnquiryDetails) => void>(() => {});
export function useEnquiry() {
  return useContext(EnquiryContext);
}
export function EnquiryForm({ initial = {} }: { initial?: EnquiryDetails }) {
  const [prepared, setPrepared] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Hello Vila's Club Resort,\n\nI would like to enquire about ${data.get("occasion")}.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nArrival / event date: ${data.get("arrival")}\nDeparture: ${data.get("departure") || "Not applicable"}\nGuests: ${data.get("guests")}\n\n${data.get("message")}\n\nPlease confirm availability and current prices.`;
    const url = `mailto:${resort.email}?subject=${encodeURIComponent(`Enquiry: ${data.get("occasion")}`)}&body=${encodeURIComponent(body)}`;
    setPrepared(url);
    window.location.href = url;
  }
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-pair">
        <label>
          Your name
          <input required name="name" autoComplete="name" placeholder="Full name" />
        </label>
        <label>
          Phone number
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your contact number"
          />
        </label>
      </div>
      <label>
        Email address
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>
      <label>
        I'm interested in
        <select name="occasion" defaultValue={initial.occasion || "A room reservation"}>
          <option>A room reservation</option>
          <option>Standard Room</option>
          <option>Premium Room</option>
          <option>Cottage Room</option>
          <option>Deluxe Room</option>
          <option>Super Deluxe Room</option>
          <option>Suite Room</option>
          <option>Family Room</option>
          <option>Quad Room</option>
          <option>King Room</option>
          <option>Wedding & reception</option>
          <option>Corporate event</option>
          <option>Anniversary</option>
          <option>Birthday celebration</option>
          <option>Dining reservation</option>
          <option>Other enquiry</option>
        </select>
      </label>
      <div className="form-pair">
        <label>
          Arrival / event date
          <input type="date" name="arrival" required defaultValue={initial.arrival} />
        </label>
        <label>
          Departure date
          <input type="date" name="departure" defaultValue={initial.departure} />
        </label>
      </div>
      <label>
        Number of guests
        <input type="number" min="1" name="guests" defaultValue={initial.guests || "2"} required />
      </label>
      <label>
        Your message
        <textarea name="message" rows={3} placeholder="Anything you would like us to know…" />
      </label>
      <Button variant="resort" type="submit">
        Enquire by email <ArrowRight />
      </Button>
      {prepared && (
        <p className="room-detail" role="status">
          Your email draft is ready, not yet sent.{" "}
          <a href={prepared} className="underline">
            Open your email app
          </a>{" "}
          or{" "}
          <a href="tel:+919046258703" className="underline">
            call the resort
          </a>{" "}
          to confirm availability.
        </p>
      )}
    </form>
  );
}
function Welcome({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setStep((s) => s + 1), 1700);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (step >= 5) onClose();
  }, [step, onClose]);
  const scene = eventScenes[step];
  return (
    <div
      className="welcome"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Vila's Club Resort"
    >
      <div className="welcome-progress" />
      {scene && (
        <img
          key={scene.image}
          className="event-image"
          src={scene.image}
          alt={scene.name}
          width={1536}
          height={1024}
        />
      )}
      <div className="welcome-content" key={step}>
        {scene ? (
          <>
            <span className="eyebrow">Life's moments, beautifully celebrated</span>
            <h2>{scene.name}</h2>
            <span className="text-xs">VILA'S CLUB RESORT · BERHAMPORE</span>
          </>
        ) : (
          <>
            <img className="welcome-logo" src={photos.logo} alt="Vila's Club Resort logo" />
            <h2>Vila's Club Resort</h2>
            <p className="welcome-tagline">Your occasion, our arrangement</p>
          </>
        )}
      </div>
      <Button className="welcome-skip" variant="hero" onClick={onClose}>
        Skip welcome <ChevronRight />
      </Button>
    </div>
  );
}
export function ResortShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [welcome, setWelcome] = useState(false);
  const [details, setDetails] = useState<EnquiryDetails>({});
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (
      !sessionStorage.getItem("vilas-welcome") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      setWelcome(true);
  }, []);
  useEffect(() => {
    if (!welcome) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, [welcome]);
  const closeWelcome = () => {
    sessionStorage.setItem("vilas-welcome", "seen");
    setWelcome(false);
  };
  const openEnquiry = (next: EnquiryDetails = {}) => {
    setDetails(next);
    dialog.current?.showModal();
  };
  return (
    <EnquiryContext.Provider value={openEnquiry}>
      <div className="topbar">
        <div className="site-container">
          <span className="flex items-center gap-2">
            <MapPin className="size-3" /> Berhampore, West Bengal
          </span>
          <span className="flex items-center gap-5">
            <a className="flex items-center gap-2" href="tel:+919046258703">
              <Phone className="size-3" /> +91 90462 58703
            </a>
            <Link className="topbar-extra" to="/dining">
              Restaurant view <ArrowRight className="inline size-3" />
            </Link>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
            <img src={photos.logo} alt="Vila's Club Resort logo" width={53} height={57} />
            <span className="brand-name">
              Vila's Club<span className="brand-sub">RESORT · BERHAMPORE</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.name}
              </Link>
            ))}
          </nav>
          <Button className="header-book" variant="resort" onClick={() => openEnquiry()}>
            Book your stay <ArrowRight />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setMenuOpen(false)}>
                {n.name}
              </Link>
            ))}
            <Button
              variant="resort"
              onClick={() => {
                setMenuOpen(false);
                openEnquiry();
              }}
            >
              Book your stay <ArrowRight />
            </Button>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand">
                <img src={photos.logo} alt="Resort logo" />
                <span className="brand-name">
                  Vila's Club<span className="brand-sub">RESORT · BERHAMPORE</span>
                </span>
              </Link>
              <p className="mt-5">
                Comfort, class & calmness.
                <br />A place to stay. A reason to celebrate.
              </p>
              <div className="flex gap-4 mt-4 text-xs">
                <a href={resort.facebook} target="_blank" rel="noreferrer">
                  Facebook ↗
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                  YouTube ↗
                </a>
              </div>
            </div>
            <div>
              <h4>Discover</h4>
              <div className="footer-links">
                {navigation.slice(1).map((n) => (
                  <Link to={n.to} key={n.to}>
                    {n.name === "Stay" ? "Rooms & cottages" : n.name}
                  </Link>
                ))}
                <Button
                  variant="link"
                  className="justify-start p-0 h-auto text-xs"
                  onClick={() => setWelcome(true)}
                >
                  <Play /> Welcome film
                </Button>
              </div>
            </div>
            <div>
              <h4>Find us</h4>
              <p>{resort.address}</p>
              <a
                className="text-xs flex gap-2 mt-3"
                href={resort.directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowRight className="size-3" />
              </a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <div className="footer-links">
                {resort.phones.map((p) => (
                  <a key={p} href={`tel:+91${p}`}>
                    +91 {p}
                  </a>
                ))}
                <a className="break-all" href={`mailto:${resort.email}`}>
                  {resort.email}
                </a>
                <span>Business enquiries: +91 9046258703</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Vila's Club Resort. All rights reserved.</span>
            <span>Stay. Dine. Celebrate.</span>
          </div>
        </div>
      </footer>
      <Button variant="resort" size="icon" className="floating-contact" asChild>
        <a
          href="tel:+919046258703"
          aria-label="Call Vila's Club Resort"
          title="Call Vila's Club Resort"
        >
          <Phone />
        </a>
      </Button>
      <dialog ref={dialog} className="enquiry-dialog">
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">Let's make it happen</span>
            <h2>Your resort enquiry</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close enquiry"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </Button>
        </div>
        <EnquiryForm key={JSON.stringify(details)} initial={details} />
      </dialog>
      {welcome && <Welcome onClose={closeWelcome} />}
    </EnquiryContext.Provider>
  );
}
