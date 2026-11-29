import { createFileRoute } from "@tanstack/react-router";
import { format } from "date-fns";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  Clock3,
  Compass,
  Flower2,
  Info,
  Landmark,
  MapPin,
  MapPinned,
  Menu,
  Mountain,
  Navigation,
  PanelsTopLeft,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Wifi,
  CarFront,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import photoRoomOne from "@/assets/image.png";
import photoExteriorOne from "@/assets/image-2.png";
import photoRoomTwo from "@/assets/image-3.png";
import photoRoomThree from "@/assets/image-4.png";
import photoValleyOne from "@/assets/image-5.png";
import photoRoomFour from "@/assets/image-6.png";
import photoWindowOne from "@/assets/image-7.png";
import photoWindowTwo from "@/assets/image-8.png";
import photoValleyTwo from "@/assets/image-9.png";
import photoExteriorTwo from "@/assets/image-10.png";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  bookingEnquirySchema,
  buildWhatsAppBookingUrl,
  type BookingEnquiry,
} from "@/lib/booking-enquiry";

const homeStayPhone = "+91 94560 12937";
const phoneLink = "tel:+919456012937";
const directionsLink = "https://maps.app.goo.gl/ehM2GQerL1XBJze8A";
const mapEmbedLink =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.9391765342493!2d79.54040091083189!3d30.635671690211417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a785b057ce334d%3A0xf64fad1a6ee7a767!2sGaurs%20home%20stay!5e0!3m2!1sen!2sin!4v1795859472803!5m2!1sen!2sin";

export const Route = createFileRoute("/")({
  component: HomeStayPage,
  head: () => ({
    meta: [
      { title: "Gaurs Home Stay Pandukeshwar | Comfortable Stay Near Badrinath" },
      {
        name: "description",
        content:
          "Stay at Gaurs Home Stay in Pandukeshwar, Uttarakhand. Enjoy comfortable rooms, mountain surroundings, and a convenient location near GMVN on the Badrinath Highway.",
      },
      {
        property: "og:title",
        content: "Gaurs Home Stay Pandukeshwar | Comfortable Stay Near Badrinath",
      },
      {
        property: "og:description",
        content:
          "Stay at Gaurs Home Stay in Pandukeshwar, Uttarakhand. Enjoy comfortable rooms, mountain surroundings, and a convenient location near GMVN on the Badrinath Highway.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Hotel",
          name: "Gaurs Home Stay",
          telephone: "+91 94560 12937",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Road, Near GMVN, Badrinath",
            addressLocality: "Pandukeshwar",
            addressRegion: "Uttarakhand",
            postalCode: "246443",
            addressCountry: "IN",
          },
          hasMap: directionsLink,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "15",
            bestRating: "5",
          },
        }),
      },
    ],
  }),
});

function HomeStayPage() {
  const [activeHero, setActiveHero] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<BookingEnquiry>({
    guestName: "",
    phoneNumber: "",
    checkIn: "",
    checkOut: "",
    adults: 1,
    children: 0,
    roomPreference: "No preference",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof BookingEnquiry, string>>
  >({});
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState<"idle" | "error" | "ready">(
    "idle",
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % 3);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const updateBookingField = <Key extends keyof BookingEnquiry,>(
    key: Key,
    value: BookingEnquiry[Key],
  ) => {
    setFormValues((current) => ({ ...current, [key]: value }));
    setFormErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setEnquiryStatus("idle");
    setWhatsAppUrl("");
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = bookingEnquirySchema.safeParse(formValues);

    if (!result.success) {
      const nextErrors: Partial<Record<keyof BookingEnquiry, string>> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (typeof key === "string" && key in formValues) {
          const field = key as keyof BookingEnquiry;
          if (!nextErrors[field]) nextErrors[field] = issue.message;
        }
      });
      setFormErrors(nextErrors);
      setEnquiryStatus("error");
      setWhatsAppUrl("");
      return;
    }

    const enquiryLink = buildWhatsAppBookingUrl(result.data);
    setFormErrors({});
    setWhatsAppUrl(enquiryLink);
    setEnquiryStatus("ready");
    window.open(enquiryLink, "_blank", "noopener,noreferrer");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
        <div className="nav-shell">
          <a className="brand-lockup" href="#home" onClick={closeMobileMenu}>
            <span className="brand-mark" aria-hidden="true">
              <Mountain size={21} strokeWidth={1.6} />
            </span>
            <span className="brand-copy">
              <span className="brand-name">Gaurs Home Stay</span>
              <span className="brand-place">Pandukeshwar · Uttarakhand</span>
            </span>
          </a>

          <nav className="desktop-navigation" aria-label="Main navigation">
            <a href="#about">Our stay</a>
            <a href="#rooms">Rooms</a>
            <a href="#nearby">Explore</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Find us</a>
            <Button asChild className="header-enquire" size="sm">
              <a href="#enquire">Enquire</a>
            </Button>
          </nav>

          <Button
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen((open) => !open)}
            size="icon"
            type="button"
            variant="ghost"
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-navigation" aria-label="Mobile navigation">
            <a href="#about" onClick={closeMobileMenu}>Our stay</a>
            <a href="#rooms" onClick={closeMobileMenu}>Rooms</a>
            <a href="#surroundings" onClick={closeMobileMenu}>Mountain views</a>
            <a href="#nearby" onClick={closeMobileMenu}>Explore nearby</a>
            <a href="#gallery" onClick={closeMobileMenu}>Gallery</a>
            <a href="#contact" onClick={closeMobileMenu}>Contact</a>
            <a className="mobile-book-link" href="#enquire" onClick={closeMobileMenu}>
              <CalendarDays size={17} aria-hidden="true" /> Make an enquiry
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero-section" id="home" aria-label="Gaurs Home Stay">
          <img
            className={`hero-scene${activeHero === 0 ? " is-current" : ""}`}
            src={photoValleyOne}
            alt="Mountain valley and river seen from the guest house"
            aria-hidden={activeHero !== 0}
            fetchPriority="high"
          />
          <img
            className={`hero-scene${activeHero === 1 ? " is-current" : ""}`}
            src={photoWindowTwo}
            alt="A mountain view framed by a room window"
            aria-hidden={activeHero !== 1}
          />
          <img
            className={`hero-scene${activeHero === 2 ? " is-current" : ""}`}
            src={photoWindowOne}
            alt="Sunlit Himalayan slopes viewed from indoors"
            aria-hidden={activeHero !== 2}
          />
          <div className="hero-veil" aria-hidden="true" />

          <div className="hero-content">
            <div className="hero-copy">
              <span className="hero-kicker">
                <Compass size={15} aria-hidden="true" /> Along the road to Badrinath
              </span>
              <h1 className="display-type hero-title">
                A peaceful Himalayan stay on the road to Badrinath
              </h1>
              <p className="hero-description">
                Welcome to Gaurs Home Stay, Pandukeshwar — a warm and comfortable
                mountain retreat near GMVN, surrounded by the natural beauty of
                Uttarakhand.
              </p>
              <div className="hero-actions">
                <Button asChild className="hero-primary" size="lg">
                  <a href="#rooms">Explore our stay <ArrowRight aria-hidden="true" /></a>
                </Button>
                <Button asChild className="hero-secondary" size="lg" variant="outline">
                  <a href={phoneLink}><Phone aria-hidden="true" /> Call now</a>
                </Button>
                <Button asChild className="hero-secondary" size="lg" variant="outline">
                  <a href={directionsLink} rel="noreferrer" target="_blank">
                    <MapPin aria-hidden="true" /> Get directions
                  </a>
                </Button>
              </div>
              <div className="hero-proof" aria-label="Rated 4.9 out of 5 from 15 Google reviews">
                <span className="rating-stars" aria-hidden="true">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </span>
                <span><strong>4.9 / 5</strong> · 15 Google reviews</span>
                <span aria-hidden="true">·</span>
                <span>Pandukeshwar, Uttarakhand</span>
              </div>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} aria-hidden="true" /> Discover the stay
          </a>
          <div className="hero-controls" aria-label="Choose a mountain photograph">
            <Button
              aria-label="Show mountain valley view"
              aria-pressed={activeHero === 0}
              className={`hero-slide-control${activeHero === 0 ? " is-current" : ""}`}
              onClick={() => setActiveHero(0)}
              size="icon"
              type="button"
              variant="ghost"
            />
            <Button
              aria-label="Show window-framed mountain view"
              aria-pressed={activeHero === 1}
              className={`hero-slide-control${activeHero === 1 ? " is-current" : ""}`}
              onClick={() => setActiveHero(1)}
              size="icon"
              type="button"
              variant="ghost"
            />
            <Button
              aria-label="Show sunlit mountain view"
              aria-pressed={activeHero === 2}
              className={`hero-slide-control${activeHero === 2 ? " is-current" : ""}`}
              onClick={() => setActiveHero(2)}
              size="icon"
              type="button"
              variant="ghost"
            />
          </div>
        </section>

        <section className="about-section section-spacing" id="about">
          <div className="section-shell about-layout">
            <div className="about-photo-stack" data-reveal>
              <img
                className="about-main-photo"
                src={photoExteriorOne}
                alt="Gaurs Home Stay building near the Badrinath Highway"
                loading="lazy"
              />
              <div className="about-inset">
                <img
                  src={photoExteriorTwo}
                  alt="Gaurs Home Stay sign outside the property"
                  loading="lazy"
                />
              </div>
              <div className="about-stamp">
                <MapPin size={16} aria-hidden="true" /> Near GMVN, Pandukeshwar
              </div>
            </div>

            <div className="about-copy" data-reveal>
              <span className="section-kicker">A little mountain warmth</span>
              <h2 className="display-type section-heading">
                A welcoming pause along your Himalayan journey
              </h2>
              <p>
                Set near GMVN on the Badrinath Highway, Gaurs Home Stay is a
                friendly place to rest in Pandukeshwar. Come in from the road,
                settle into a clean room, and take in the mountain surroundings
                at your own pace.
              </p>
              <p>
                For pilgrims and travellers passing through Uttarakhand, the
                location offers a convenient overnight stop with a warm,
                straightforward welcome.
              </p>
              <ul className="about-points">
                <li><Check size={16} aria-hidden="true" /> Convenient highway location</li>
                <li><Check size={16} aria-hidden="true" /> Comfortable, clean rooms</li>
                <li><Check size={16} aria-hidden="true" /> Clean washrooms</li>
                <li><Check size={16} aria-hidden="true" /> Mountain and balcony views</li>
                <li><Check size={16} aria-hidden="true" /> Budget-friendly overnight stays</li>
                <li><Check size={16} aria-hidden="true" /> A helpful base for pilgrims and travellers</li>
              </ul>
              <a className="text-link" href="#enquire">
                Ask about a stay <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="rooms-section section-spacing" id="rooms">
          <div className="section-shell">
            <div className="section-topline" data-reveal>
              <div>
                <span className="section-kicker">Settle in, breathe out</span>
                <h2 className="display-type section-heading">Comfort for the road ahead</h2>
              </div>
              <p className="section-intro">
                Simple, welcoming rooms offer a comfortable place to pause.
                Contact us directly to ask about room availability and your
                preferred view.
              </p>
            </div>

            <div className="room-grid">
              <article className="room-card" data-reveal>
                <img className="room-card-photo" src={photoRoomOne} alt="A clean guest room with a large bed and mountain-facing window" loading="lazy" />
                <div className="room-card-copy">
                  <h3>A comfortable room</h3>
                  <p>A restful, tidy space to unwind after a day on the Badrinath route.</p>
                  <a className="text-link" href="#enquire">Call to enquire <ArrowRight size={15} aria-hidden="true" /></a>
                </div>
              </article>
              <article className="room-card" data-reveal>
                <img className="room-card-photo" src={photoRoomTwo} alt="Guest room with bright window and neatly prepared bedding" loading="lazy" />
                <div className="room-card-copy">
                  <h3>Light-filled interiors</h3>
                  <p>Clean, airy surroundings and a quiet place to make yourself at home.</p>
                  <a className="text-link" href="#enquire">Call to enquire <ArrowRight size={15} aria-hidden="true" /></a>
                </div>
              </article>
              <article className="room-card" data-reveal>
                <img className="room-card-photo" src={photoRoomThree} alt="Guest room with a large window looking toward the mountains" loading="lazy" />
                <div className="room-card-copy">
                  <h3>Rest with a view</h3>
                  <p>Mountain scenery brings a little of the outdoors into your stay.</p>
                  <a className="text-link" href="#enquire">Call to enquire <ArrowRight size={15} aria-hidden="true" /></a>
                </div>
              </article>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]" data-reveal>
              <img className="h-52 w-full rounded-md object-cover sm:h-60" src={photoRoomFour} alt="An additional view of a guest room at Gaurs Home Stay" loading="lazy" />
              <div className="flex min-h-52 flex-col justify-center border border-border bg-background px-6 py-7 sm:min-h-60 sm:px-8">
                <span className="section-kicker">A restful overnight stop</span>
                <h3 className="display-type mt-2 text-3xl leading-tight text-forest-deep">Room details, best confirmed directly</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
                  Room preferences and availability can vary. Call or send a
                  booking enquiry and the property can help you choose what
                  suits your visit.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="scene-section" id="surroundings">
          <img
            className="scene-photo"
            src={photoValleyTwo}
            alt="Mountain slopes and an open meadow in the Uttarakhand Himalayas"
            loading="lazy"
          />
          <div className="scene-scrim" aria-hidden="true" />
          <div className="scene-content" data-reveal>
            <span className="section-kicker">Pandukeshwar, in the high Himalayas</span>
            <h2 className="display-type section-heading">Wake up to the beauty of the Himalayas</h2>
            <p className="section-intro">
              Mountain slopes, fresh air and a quieter pace make this a
              memorable stretch of the Badrinath Highway. Some rooms look out
              toward the surrounding scenery; ask the property what is
              available for your dates.
            </p>
            <span className="scene-note"><Mountain size={18} aria-hidden="true" /> A mountain setting to return to</span>
          </div>
        </section>

        <section className="nearby-section section-spacing" id="nearby">
          <div className="section-shell">
            <div data-reveal>
              <span className="section-kicker">Journeys from Pandukeshwar</span>
              <h2 className="display-type section-heading">Your gateway to spiritual journeys &amp; Himalayan adventures</h2>
              <p className="section-intro">
                Set along the Badrinath route, Pandukeshwar makes a convenient
                place to pause as you explore the region.
              </p>
            </div>
            <div className="destination-grid">
              <article className="destination-card" data-reveal>
                <span className="destination-icon"><Landmark size={21} aria-hidden="true" /></span>
                <h3>Badrinath Temple</h3>
                <p>An important pilgrimage destination in the Himalayan foothills. The reported drive is approximately 45 minutes; actual time depends on road and weather conditions.</p>
              </article>
              <article className="destination-card" data-reveal>
                <span className="destination-icon"><Mountain size={21} aria-hidden="true" /></span>
                <h3>Hemkund Sahib</h3>
                <p>A revered Sikh pilgrimage destination in a striking high-Himalayan setting.</p>
              </article>
              <article className="destination-card" data-reveal>
                <span className="destination-icon"><Flower2 size={21} aria-hidden="true" /></span>
                <h3>Valley of Flowers</h3>
                <p>A celebrated natural landscape known for its seasonal blooms and trekking appeal.</p>
              </article>
              <article className="destination-card" data-reveal>
                <span className="destination-icon"><MapPinned size={21} aria-hidden="true" /></span>
                <h3>Pandukeshwar</h3>
                <p>A mountain village along the Badrinath route, and home to Gaurs Home Stay near GMVN.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="amenities-section section-spacing" id="amenities">
          <div className="section-shell">
            <div data-reveal>
              <span className="section-kicker">Thoughtful essentials</span>
              <h2 className="display-type section-heading">A stay made easy</h2>
              <p className="section-intro">
                The comforts and conveniences travellers need for a relaxed
                overnight stop.
              </p>
            </div>
            <div className="amenity-grid">
              <article className="amenity-item"><BedDouble size={22} aria-hidden="true" /><div><h3>Clean guest rooms</h3><p>A comfortable place to rest between journeys.</p></div></article>
              <article className="amenity-item"><Bath size={22} aria-hidden="true" /><div><h3>Clean washrooms</h3><p>Practical comfort for your mountain stay.</p></div></article>
              <article className="amenity-item"><Mountain size={22} aria-hidden="true" /><div><h3>Mountain surroundings</h3><p>Scenic Himalayan views in the area.</p></div></article>
              <article className="amenity-item"><PanelsTopLeft size={22} aria-hidden="true" /><div><h3>Balcony views</h3><p>Ask which rooms offer a balcony view.</p></div></article>
              <article className="amenity-item"><Sparkles size={22} aria-hidden="true" /><div><h3>Budget-friendly stay</h3><p>Ask directly for current room rates.</p></div></article>
              <article className="amenity-item"><Navigation size={22} aria-hidden="true" /><div><h3>Highway location</h3><p>Near GMVN on Badrinath Highway.</p></div></article>
            </div>
            <p className="amenity-caveat"><Info size={16} aria-hidden="true" /> Some third-party listings mention Wi-Fi, free parking and 24-hour security. Please confirm these facilities directly with the property before your visit.</p>
          </div>
        </section>

        <section className="experience-section section-spacing" id="experience">
          <div className="section-shell experience-layout">
            <div data-reveal>
              <span className="section-kicker">Guest experience</span>
              <h2 className="display-type section-heading">A well-loved stop on the Badrinath route</h2>
              <p className="section-intro">
                Guests have highlighted clean rooms and washrooms, mountain
                and balcony views, good value for an overnight stay, and a
                convenient location along the route.
              </p>
              <div className="review-score" aria-label="4.9 out of 5 based on 15 Google reviews">
                <span className="review-number">4.9</span>
                <span className="review-detail">
                  <span className="rating-stars" aria-hidden="true">
                    <Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" />
                  </span>
                  <strong>15 Google reviews</strong>
                  <span>Guest rating out of 5</span>
                </span>
              </div>
            </div>
            <div className="review-highlights" data-reveal aria-label="Reported guest feedback highlights">
              <div className="review-highlight"><Check size={17} aria-hidden="true" /> Clean, comfortable rooms</div>
              <div className="review-highlight"><Check size={17} aria-hidden="true" /> Clean washrooms</div>
              <div className="review-highlight"><Check size={17} aria-hidden="true" /> Mountain and balcony views</div>
              <div className="review-highlight"><Check size={17} aria-hidden="true" /> Budget-friendly overnight stays</div>
              <div className="review-highlight"><Check size={17} aria-hidden="true" /> Convenient Badrinath route location</div>
              <div className="review-highlight"><Star size={17} aria-hidden="true" /> 4.9 / 5 from 15 Google reviews</div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-spacing" id="gallery">
          <div className="section-shell">
            <div className="section-topline" data-reveal>
              <div>
                <span className="section-kicker">A glimpse of the stay</span>
                <h2 className="display-type section-heading">Rooms, views &amp; the mountain setting</h2>
              </div>
              <p className="section-intro">A collection of original photographs from Gaurs Home Stay and the surrounding landscape.</p>
            </div>
            <div className="gallery-grid" data-reveal>
              <div className="gallery-cell">
                <Button aria-label="Open guest room photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoRoomOne)} type="button" variant="ghost">
                  <img src={photoRoomOne} alt="Guest room with bed, chairs and mountain-facing window" loading="lazy" /><span className="gallery-caption">Guest room</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open home stay exterior photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoExteriorOne)} type="button" variant="ghost">
                  <img src={photoExteriorOne} alt="Gaurs Home Stay exterior at dusk" loading="lazy" /><span className="gallery-caption">The home stay</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open bright guest room photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoRoomTwo)} type="button" variant="ghost">
                  <img src={photoRoomTwo} alt="Bright guest room with prepared bedding" loading="lazy" /><span className="gallery-caption">A restful room</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open mountain-view room photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoRoomThree)} type="button" variant="ghost">
                  <img src={photoRoomThree} alt="Guest room with a view toward the mountains" loading="lazy" /><span className="gallery-caption">Room with a view</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open Himalayan valley photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoValleyOne)} type="button" variant="ghost">
                  <img src={photoValleyOne} alt="Himalayan valley and river beneath a blue sky" loading="lazy" /><span className="gallery-caption">Mountain valley</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open additional guest room photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoRoomFour)} type="button" variant="ghost">
                  <img src={photoRoomFour} alt="Additional guest room at Gaurs Home Stay" loading="lazy" /><span className="gallery-caption">A quiet night in</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open mountain window photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoWindowOne)} type="button" variant="ghost">
                  <img src={photoWindowOne} alt="Mountain slopes through an open guest room window" loading="lazy" /><span className="gallery-caption">The mountain view</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open valley window photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoWindowTwo)} type="button" variant="ghost">
                  <img src={photoWindowTwo} alt="Green valley and mountain seen through a room window" loading="lazy" /><span className="gallery-caption">A view from indoors</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open hillside landscape photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoValleyTwo)} type="button" variant="ghost">
                  <img src={photoValleyTwo} alt="Open mountain meadow in Uttarakhand" loading="lazy" /><span className="gallery-caption">The Himalayan outdoors</span>
                </Button>
              </div>
              <div className="gallery-cell">
                <Button aria-label="Open home stay sign photograph" className="gallery-trigger" onClick={() => setActivePhoto(photoExteriorTwo)} type="button" variant="ghost">
                  <img src={photoExteriorTwo} alt="Gaurs Home Stay sign and entrance" loading="lazy" /><span className="gallery-caption">Find us near GMVN</span>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Dialog open={activePhoto !== null} onOpenChange={(open) => !open && setActivePhoto(null)}>
          <DialogContent className="lightbox-panel">
            <DialogTitle className="sr-only">Gaurs Home Stay photo</DialogTitle>
            {activePhoto && <img className="lightbox-image" src={activePhoto} alt="Enlarged photograph from Gaurs Home Stay" />}
          </DialogContent>
        </Dialog>

        <section className="booking-section section-spacing" id="enquire">
          <div className="section-shell booking-layout">
            <div className="booking-aside" data-reveal>
              <span className="section-kicker">Plan your stay</span>
              <h2 className="display-type section-heading">A few details, then a direct enquiry</h2>
              <p className="section-intro">
                Tell us when you hope to visit. Your details will be prepared
                in WhatsApp so you can send them directly to the property.
              </p>
              <div className="timing-panel" aria-label="Check-in and check-out times">
                <div className="timing-item"><span>Check-in</span><strong>12:00 PM</strong></div>
                <div className="timing-item"><span>Check-out</span><strong>Until 10:00 AM</strong></div>
              </div>
              <p className="timing-note">Flexible morning check-out arrangements have been reported. Please confirm your exact timing directly with the property.</p>
              <a className="booking-contact" href={phoneLink}><Phone size={17} aria-hidden="true" /> Call {homeStayPhone}</a>
            </div>

            <form className="booking-form" onSubmit={submitEnquiry} noValidate data-reveal>
              <div className="booking-form-heading">
                <h3>Booking enquiry</h3>
                <p>Share your travel details and ask the property to confirm availability.</p>
              </div>
              <div className="booking-fields">
                <div className="booking-field">
                  <label className="booking-label" htmlFor="guestName">Guest name <span aria-hidden="true">*</span></label>
                  <Input autoComplete="name" className="booking-input" id="guestName" maxLength={80} onChange={(event) => updateBookingField("guestName", event.target.value)} value={formValues.guestName} aria-invalid={Boolean(formErrors.guestName)} aria-describedby={formErrors.guestName ? "guestName-error" : undefined} />
                  {formErrors.guestName && <p className="field-error" id="guestName-error">{formErrors.guestName}</p>}
                </div>
                <div className="booking-field">
                  <label className="booking-label" htmlFor="phoneNumber">Phone number <span aria-hidden="true">*</span></label>
                  <Input autoComplete="tel" className="booking-input" id="phoneNumber" inputMode="tel" maxLength={20} onChange={(event) => updateBookingField("phoneNumber", event.target.value)} value={formValues.phoneNumber} aria-invalid={Boolean(formErrors.phoneNumber)} aria-describedby={formErrors.phoneNumber ? "phoneNumber-error" : undefined} />
                  {formErrors.phoneNumber && <p className="field-error" id="phoneNumber-error">{formErrors.phoneNumber}</p>}
                </div>
                <DateField
                  disabledBefore={undefined}
                  error={formErrors.checkIn}
                  id="checkIn"
                  label="Check-in date"
                  onChange={(value) => updateBookingField("checkIn", value)}
                  value={formValues.checkIn}
                />
                <DateField
                  disabledBefore={formValues.checkIn ? fromDateValue(formValues.checkIn) : undefined}
                  error={formErrors.checkOut}
                  id="checkOut"
                  label="Check-out date"
                  onChange={(value) => updateBookingField("checkOut", value)}
                  value={formValues.checkOut}
                />
                <div className="booking-field">
                  <label className="booking-label" htmlFor="adults">Adults <span aria-hidden="true">*</span></label>
                  <Input className="booking-input" id="adults" max={20} min={1} onChange={(event) => updateBookingField("adults", Number(event.target.value))} type="number" value={formValues.adults} aria-invalid={Boolean(formErrors.adults)} aria-describedby={formErrors.adults ? "adults-error" : undefined} />
                  {formErrors.adults && <p className="field-error" id="adults-error">{formErrors.adults}</p>}
                </div>
                <div className="booking-field">
                  <label className="booking-label" htmlFor="children">Children</label>
                  <Input className="booking-input" id="children" max={20} min={0} onChange={(event) => updateBookingField("children", Number(event.target.value))} type="number" value={formValues.children} aria-invalid={Boolean(formErrors.children)} aria-describedby={formErrors.children ? "children-error" : undefined} />
                  {formErrors.children && <p className="field-error" id="children-error">{formErrors.children}</p>}
                </div>
                <div className="booking-field booking-field--wide">
                  <label className="booking-label" htmlFor="roomPreference">Room preference</label>
                  <Select onValueChange={(value) => updateBookingField("roomPreference", value)} value={formValues.roomPreference}>
                    <SelectTrigger aria-label="Room preference" className="booking-select-trigger" id="roomPreference">
                      <SelectValue placeholder="Choose a preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="No preference">No preference</SelectItem>
                      <SelectItem value="Mountain view, if available">Mountain view, if available</SelectItem>
                      <SelectItem value="Please advise">Please advise</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.roomPreference && <p className="field-error">{formErrors.roomPreference}</p>}
                </div>
                <div className="booking-field booking-field--wide">
                  <label className="booking-label" htmlFor="message">Additional message</label>
                  <Textarea className="booking-textarea" id="message" maxLength={1000} onChange={(event) => updateBookingField("message", event.target.value)} placeholder="Anything you would like the property to know?" value={formValues.message} aria-invalid={Boolean(formErrors.message)} aria-describedby={formErrors.message ? "message-error" : undefined} />
                  {formErrors.message && <p className="field-error" id="message-error">{formErrors.message}</p>}
                </div>
              </div>

              {enquiryStatus === "error" && <p className="field-error mt-4" role="alert">Please review the highlighted details and try again.</p>}
              <Button className="booking-submit" type="submit">
                Send booking enquiry <ArrowUpRight size={17} aria-hidden="true" />
              </Button>
              <p className="booking-disclaimer">This is an enquiry only. Your stay is not confirmed until the property replies.</p>
              {enquiryStatus === "ready" && whatsAppUrl && (
                <div className="booking-status" role="status">
                  <span>Your details are ready in WhatsApp. Review them and tap Send to contact the property; your stay is not confirmed yet.</span>
                  <a href={whatsAppUrl} rel="noreferrer" target="_blank">Open WhatsApp enquiry <ArrowUpRight size={14} aria-hidden="true" /></a>
                </div>
              )}
            </form>
          </div>
        </section>

        <section className="contact-section section-spacing" id="contact">
          <div className="section-shell">
            <div data-reveal>
              <span className="section-kicker">Find your way here</span>
              <h2 className="display-type section-heading">A warm welcome in Pandukeshwar</h2>
              <p className="section-intro">Near GMVN on Badrinath Highway, Uttarakhand.</p>
            </div>
            <div className="contact-layout">
              <div className="contact-details" data-reveal>
                <div className="contact-row">
                  <span className="contact-row-icon"><MapPin size={18} aria-hidden="true" /></span>
                  <div><h3>Address</h3><p>Road, Near GMVN, Badrinath, Pandukeshwar, Uttarakhand 246443, India</p></div>
                </div>
                <div className="contact-row">
                  <span className="contact-row-icon"><Phone size={18} aria-hidden="true" /></span>
                  <div><h3>Call the property</h3><a href={phoneLink}>{homeStayPhone}</a></div>
                </div>
                <div className="contact-row">
                  <span className="contact-row-icon"><Clock3 size={18} aria-hidden="true" /></span>
                  <div><h3>Check-in &amp; check-out</h3><p>Check-in from 12:00 PM · Check-out until 10:00 AM</p></div>
                </div>
                <div className="contact-actions">
                  <Button asChild>
                    <a href={phoneLink}><Phone size={16} aria-hidden="true" /> Call now</a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={directionsLink} rel="noreferrer" target="_blank"><MapPin size={16} aria-hidden="true" /> Directions</a>
                  </Button>
                </div>
              </div>
              <div className="map-frame-wrap" data-reveal>
                <iframe
                  className="map-frame"
                  src={mapEmbedLink}
                  title="Map showing Gaurs Home Stay in Pandukeshwar"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-brand">
            <a className="brand-lockup" href="#home">
              <span className="brand-mark" aria-hidden="true"><Mountain size={21} strokeWidth={1.6} /></span>
              <span className="brand-copy"><span className="brand-name">Gaurs Home Stay</span><span className="brand-place">Pandukeshwar · Uttarakhand</span></span>
            </a>
            <p>A warm and comfortable mountain stay near GMVN on the road to Badrinath.</p>
          </div>
          <div>
            <h2 className="footer-heading">Explore</h2>
            <nav className="footer-navigation" aria-label="Footer navigation">
              <a href="#about">Our stay</a>
              <a href="#rooms">Guest rooms</a>
              <a href="#nearby">Nearby destinations</a>
              <a href="#gallery">Photo gallery</a>
              <a href="#enquire">Booking enquiry</a>
            </nav>
          </div>
          <div className="footer-contact">
            <h2 className="footer-heading">Get in touch</h2>
            <p>Road, Near GMVN, Badrinath, Pandukeshwar, Uttarakhand 246443, India</p>
            <a href={phoneLink}><Phone size={15} aria-hidden="true" /> {homeStayPhone}</a>
            <br />
            <a href={directionsLink} rel="noreferrer" target="_blank"><MapPin size={15} aria-hidden="true" /> Get directions</a>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} Gaurs Home Stay. All rights reserved.</span>
          <span>Made for the road to Badrinath.</span>
        </div>
      </footer>

      <Button asChild className="floating-call md:hidden" size="lg">
        <a href={phoneLink}><Phone size={18} aria-hidden="true" /> Call Gaurs Home Stay</a>
      </Button>
    </>
  );
}

type DateFieldProps = {
  disabledBefore: Date | undefined;
  error: string | undefined;
  id: string;
  label: string;
  onChange: (value: string) => void;
  value: string;
};

function DateField({ disabledBefore, error, id, label, onChange, value }: DateFieldProps) {
  const selectedDate = value ? fromDateValue(value) : undefined;
  const minimumDate = disabledBefore ?? startOfToday();

  return (
    <div className="booking-field">
      <label className="booking-label" htmlFor={id}>{label} <span aria-hidden="true">*</span></label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={Boolean(error)}
            className={`date-trigger${error ? " has-error" : ""}`}
            id={id}
            type="button"
            variant="outline"
          >
            <CalendarDays size={16} aria-hidden="true" />
            {selectedDate ? format(selectedDate, "EEE, d MMM yyyy") : `Select ${label.toLowerCase()}`}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="calendar-popover">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => onChange(date ? toDateValue(date) : "")}
            disabled={(date) => date < minimumDate}
            className="pointer-events-auto"
          />
        </PopoverContent>
      </Popover>
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function startOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function fromDateValue(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year ?? 0, (month ?? 1) - 1, day ?? 1);
}

function toDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}