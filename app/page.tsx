import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Studio from "@/components/Studio";
import Img, { Strip, Tile } from "@/components/Img";
import TileReveal from "@/components/TileReveal";
import Reveal from "@/components/Reveal";
import Jump from "@/components/Jump";
import FooterHeight from "@/components/FooterHeight";
import { FacebookIcon, MailIcon, PhoneIcon, PinIcon, QuoteIcon, SunIcon } from "@/components/Icons";
import { CONTACT, NAV } from "@/lib/site";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />

        {/* Welcome */}
        <section id="welcome" className="frame welcome" aria-labelledby="welcome-title">
          <div className="cell w-text panel panel--shell">
            <h2 id="welcome-title" data-reveal>
              Welcome to Yoga Balé
            </h2>
            <p className="open-note" data-reveal>
              <SunIcon /> We are open!
            </p>
            <p data-reveal>A space for everyone to share the collective practice of yoga, be it your first class or your hundredth.</p>
            <p data-reveal>Our Hatha classes support deep opening and connection, with a focus on alignment.</p>
            <ul className="chips" data-reveal>
              <li>Asana</li>
              <li>Pranayama</li>
              <li>Mantra</li>
              <li>Alignment</li>
            </ul>
            <Jump to="classes" className="link-arrow" data-reveal>
              View our class schedule
            </Jump>
          </div>
          <TileReveal className="cell w-photo" seed={1}>
            <Img name="welcome-class" alt="Students sitting cross-legged on blue mats over the painted tile floor" sizes="(min-width: 1024px) max(33vw, 122vh), 100vw" position="30% 50%" />
          </TileReveal>
          <TileReveal className="cell w-floor" seed={2}>
            <Img name="welcome-floor" alt="Close view of the hand-painted tile floor of the balé" sizes="(min-width: 1024px) 42vw, 100vw" />
          </TileReveal>
          <div className="cell w-tiles" aria-hidden="true">
            {["solo-01", "solo-40"].map((t) => (
              <div key={t} className="flip-tile">
                <Tile name={t} />
              </div>
            ))}
          </div>
        </section>

        {/* Classes */}
        <section id="classes" className="frame classes" aria-labelledby="classes-title">
          <div className="cell c-tiles" aria-hidden="true">
            {["tile-40", "tile-21", "tile-00", "tile-30", "tile-10", "tile-41"].map((t) => (
              <div key={t} className="flip-tile">
                <Tile name={t} />
              </div>
            ))}
          </div>
          <div className="cell c-intro panel panel--teal">
            <h2 id="classes-title" data-reveal>
              Hatha yoga
            </h2>
            <p data-reveal>Choose from our two morning classes.</p>
            <p className="season" data-reveal>
              From the beginning of November until the end of March.
            </p>
            <Jump to="teacher" className="link-arrow" data-reveal>
              Meet our teacher
            </Jump>
          </div>
          <div className="cell c-days">
            {[
              { short: "Thu", day: "Thursday mornings" },
              { short: "Sat", day: "Saturday mornings" },
            ].map((d) => (
              <article key={d.short} className="day" data-reveal>
                <div className="day-badge" aria-hidden="true">
                  <span>{d.short}</span>
                </div>
                <div className="day-text">
                  <h3>{d.day}</h3>
                  <p className="day-time">
                    <time>8:00</time> – <time>9:30am</time>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Teacher */}
        <section id="teacher" className="frame teacher" aria-labelledby="teacher-title">
          <div className="cell t-field">
            <Strip n={0} className="t-field-bg" sizes="(min-width: 1024px) max(41vw, 186vh), 204vw" />
            <TileReveal className="t-medallion" seed={3}>
              <Img name="teacher-kimberley" alt="Kimberley smiling with her palms together" sizes="(min-width: 1024px) 30vw, 70vw" />
            </TileReveal>
          </div>
          <div className="cell t-text panel">
            <h2 id="teacher-title" data-reveal>
              Kimberley
            </h2>
            <p data-reveal>Trained 200 hours in Rishikesh, India, with her friend and teacher Yogi Amit.</p>
            <ul className="ticks" data-reveal>
              <li>Deep, slow practice with asana, mantra and pranayama</li>
              <li>Iyengar-inspired emphasis on alignment</li>
            </ul>
            <blockquote data-reveal>
              “I see yoga as a way to heal our bodies, be it emotionally or physically. It is also a way to keep us strong, flexible and positive.”
            </blockquote>
            <Jump to="studio" className="link-arrow" data-reveal>
              Have a look at our studio
            </Jump>
          </div>
          <TileReveal className="cell t-photo" seed={4}>
            <Img name="teacher-sunset" alt="Standing balance pose silhouetted against the sunset over the sea" sizes="(min-width: 1024px) max(25vw, 78vh), 100vw" position="50% 60%" />
          </TileReveal>
        </section>

        <Studio />

        {/* Reviews */}
        <section id="reviews" className="frame reviews" aria-labelledby="reviews-title">
          <div className="cell r-head panel panel--shell">
            <h2 id="reviews-title" data-reveal>
              What our students say
            </h2>
            <Jump to="about" className="link-arrow" data-reveal>
              Want to know more about us?
            </Jump>
          </div>
          <figure className="cell r-quote panel" data-reveal>
            <QuoteIcon />
            <blockquote>I had a superb experience with Kimberley at Yoga Balé! The lesson had a great balance between relaxing and more physical positions – and the views are spectacular!</blockquote>
            <figcaption>
              Antoine V. <span>France</span>
            </figcaption>
          </figure>
          <TileReveal className="cell r-tile r-tile--a" seed={5}>
            <Strip n={3} sizes="(min-width: 1024px) max(34vw, 90vh), 100vw" />
          </TileReveal>
          <TileReveal className="cell r-tile r-tile--b" seed={6}>
            <Strip n={1} sizes="(min-width: 1024px) max(26vw, 90vh), 100vw" />
          </TileReveal>
          <TileReveal className="cell r-tile r-tile--c" seed={7}>
            <Strip n={4} sizes="(min-width: 1024px) max(34vw, 90vh), 100vw" />
          </TileReveal>
          <figure className="cell r-quote r-quote--indigo panel panel--indigo" data-reveal>
            <QuoteIcon />
            <blockquote>Kimberley was the perfect teacher for my first yoga class. I felt totally comfortable, despite being a total beginner… The location is obviously extraordinary, I can’t wait to go again!</blockquote>
            <figcaption>
              Rebecca R. <span>UK</span>
            </figcaption>
          </figure>
        </section>

        {/* About */}
        <section id="about" className="frame about" aria-labelledby="about-title">
          <TileReveal className="cell a-photo" seed={6}>
            <Img name="about-panorama" alt="Panorama over Padang Bai harbour and bay from the hill of the balé" sizes="(min-width: 1024px) max(44vw, 137vh), 100vw" position="50% 60%" />
          </TileReveal>
          <div className="cell a-text panel">
            <h2 id="about-title" data-reveal>
              A balé above the bay
            </h2>
            <p data-reveal>
              Built by Buyung and Kimberley in Padang Bai Panorama, with views across the bay to Mount Batur, Nusa Penida and the Gili Islands.
            </p>
            <p data-reveal>Padang Bai is more than the gateway to the Gilis: beaches, a friendly village and the real Bali.</p>
          </div>
          <div className="cell a-fact a-fact--teal" data-reveal>
            <Tile name="solo-02" className="a-fact-tile" />
            <div className="a-fact-body">
            <h3>Rainwater reservoir</h3>
            <p>The balé sits on a tank that collects and filters rain for the dry season.</p>
            </div>
          </div>
          <div className="cell a-fact a-fact--indigo" data-reveal>
            <Tile name="solo-32" className="a-fact-tile" />
            <div className="a-fact-body">
            <h3>Hand-painted tiles</h3>
            <p>
              The floor is courtesy of{" "}
              <a href="https://www.sadustiles.com" target="_blank" rel="noopener noreferrer">
                Sadus Tiles
              </a>
              .
            </p>
            </div>
          </div>
          <div className="cell a-fact a-fact--shell" data-reveal>
            <Tile name="solo-12" className="a-fact-tile" />
            <div className="a-fact-body">
            <h3>Land to build on</h3>
            <p>
              Plots above the balé for eco homes.{" "}
              <a href={`mailto:${CONTACT.email}?subject=Land%20at%20Padang%20Bai%20Panorama`}>Ask Buyung</a>
            </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="frame frame--last contact" aria-labelledby="contact-title">
          <div className="cell k-info panel panel--indigo">
            <h2 id="contact-title" data-reveal>
              Contact &amp; location
            </h2>
            <p data-reveal>Reach us by phone, email or Facebook.</p>
            <ul className="contact-list" data-reveal>
              <li>
                <a href={CONTACT.phoneHref}>
                  <PhoneIcon /> {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>
                  <MailIcon /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon /> YogaBalePadangBai
                </a>
              </li>
            </ul>
          </div>
          <div className="cell k-dir panel panel--shell">
            <h3 data-reveal>Directions</h3>
            <ul className="route" data-reveal>
              <li>From the ferry terminal entrance, take the road on the right up the hill towards Mimba.</li>
              <li>At the top, just after the phone antenna, turn right at the Yoga Balé sign.</li>
              <li>Keep going higher until you see a gate on your right.</li>
              <li>Congratulations, you have arrived!</li>
            </ul>
            <a className="link-arrow" href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer" data-reveal>
              <PinIcon /> Open in Google Maps
            </a>
          </div>
          <div className="cell k-map">
            <iframe src={CONTACT.map} title="Map showing Padang Bai Yoga Balé" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Jump to="home" className="wordmark wordmark--light" translate="no">
          Padang Bai Yoga Balé
        </Jump>
        <nav aria-label="Footer">
          {NAV.map(({ id, label }) => (
            <Jump key={id} to={id}>
              {label}
            </Jump>
          ))}
        </nav>
        <p className="copy">© {new Date().getFullYear()} Padang Bai Yoga Balé, Bali</p>
      </footer>
      <FooterHeight />
      <Reveal />
    </>
  );
}
