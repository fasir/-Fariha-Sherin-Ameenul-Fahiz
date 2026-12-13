import type { StaticImageData } from "next/image";
import bouquet from "@/assets/bouquet.webp";
import chandelier from "@/assets/chandelier.webp";
import florals from "@/assets/florals.webp";
import inshallah from "@/assets/inshallah.webp";
import ornament from "@/assets/ornament.webp";
import saveTheDate from "@/assets/save-the-date.webp";
import venueMap from "@/assets/venue.webp";
import Countdown from "@/components/Countdown";
import Effects from "@/components/Effects";
import Opening from "@/components/Opening";
import Rsvp from "@/components/Rsvp";
import ScratchDate from "@/components/ScratchDate";
import { display, wedding } from "@/lib/wedding";

// The artwork is already resized and compressed, so plain <img> tags are enough.
const art = ({ src, width, height }: StaticImageData) => ({ src, width, height });

const { bride, groom } = wedding;

function Person({ name, parents, address }: typeof bride) {
  return (
    <>
      <b>{name}</b>
      {parents && <span>{parents}</span>}
      {address && <span>{address}</span>}
    </>
  );
}

export default function Page() {
  return (
    <>
      <Opening />
      <Effects />

      <main className="page">
        <section className="details-section">
          <img {...art(florals)} className="florals" alt="" />
          <img {...art(chandelier)} className="chandelier" alt="" />

          <div className="cover scroll-animate">
            <div>
              <p className="small-text">
                Together with <br />
                their families
              </p>
              <h1 className="names">
                {bride.name}
                <span className="ampersand" role="img" aria-label="and">
                  -♡-
                </span>
                {groom.name}
              </h1>
              <p className="small-text">
                We would like to invite you to
                <br />
                celebrate with us the most
                <br />
                special day of our lives.
              </p>
            </div>
            <div className="scroll-indicator" aria-hidden="true">
              <div className="scroll-indicator-bar" />
              <span>scroll</span>
            </div>
          </div>

          <div className="invitation scroll-animate">
            <h2 className="bismillah" lang="ar" dir="rtl">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </h2>
            <p className="small-text">
              In the name of Allah
              <br />
              the most Gracious and the most Merciful
            </p>
            <div className="small-text invitation-body">
              <p>
                Together with our families, we cordially invite your gracious presence with family on
                the auspicious occasion of the marriage of
              </p>
              <p>
                <Person {...bride} />
              </p>
              <p>with</p>
              <p>
                <Person {...groom} />
              </p>
            </div>
            <img {...art(ornament)} className="ornament" alt="" loading="lazy" />
          </div>
        </section>

        <section className="scratch-section">
          <div className="scroll-animate">
            <h2 className="reveal-text">Reveal</h2>
            <p className="discover-text">
              Scratch to
              <br />
              discover the date
            </p>
            <ScratchDate parts={display.scratch} label={display.long} />
          </div>
        </section>

        <section className="venue-section">
          <div className="scroll-animate">
            <div className="save-date">
              <img {...art(saveTheDate)} alt="Save the date" loading="lazy" />
              <p>
                {display.dotted}
                <small>{display.weekday}</small>
              </p>
            </div>
            <h2 className="script-title">Days to Go...</h2>
            <Countdown target={display.startsAt} />
          </div>
        </section>

        <section className="itinerary-section">
          <div className="scroll-animate">
            <h2 className="script-title nikkah">Nikkah</h2>
            <p className="event-time">{display.time || display.long}</p>
          </div>
        </section>

        <section className="venue-section">
          <div className="scroll-animate">
            <h2 className="venue-title">Venue</h2>
            <a className="venue-link" href={wedding.mapUrl} target="_blank" rel="noopener noreferrer">
              <img {...art(venueMap)} alt={`Map to ${wedding.venue}`} loading="lazy" />
              <span>▲ Click on the venue to see the location in Google Map</span>
            </a>
            <p className="venue-name">{wedding.venue}</p>
          </div>
        </section>

        <section className="rsvp-section">
          <div className="scroll-animate">
            <h2 className="rsvp-title">RSVP</h2>
            <p className="rsvp-sub">Will you be attending?</p>
            <Rsvp />
          </div>
        </section>

        <section className="thankyou-section">
          <div className="scroll-animate">
            <img {...art(inshallah)} className="inshallah" alt="Insha Allah" loading="lazy" />
            <img {...art(bouquet)} className="bouquet" alt="" loading="lazy" />
          </div>
        </section>
      </main>
    </>
  );
}
