import ChartView from "@/components/ChartView";
import ClassPicker from "@/components/ClassPicker";
import Donate from "@/components/Donate";
import { charts } from "@/lib/charts";
import { site } from "@/lib/site";

export default function Home() {
  const { email, phone, address } = site.contact;
  const hasContact = email || phone || address;

  return (
    <>
      <header className="hero">
        <h1>{site.name}</h1>
        <p className="where">{site.location}</p>
        <p>{site.tagline}</p>
        <nav>
          <a href="#wowels">wowels</a>
          <a href="#classes">classes</a>
          <a href="#demo">{site.demo.title}</a>
          <a href="#donate">donate</a>
          {hasContact && <a href="#contact">contact</a>}
        </nav>
      </header>

      <main>
        <section id="about">
          <p className="lead">{site.about}</p>
          <a className="btn" href="#donate">donate</a>
        </section>

        <section id="wowels">
          <h2>wowels</h2>
          <ChartView chart={charts["charts/wowels"]} />
        </section>

        <section id="widio">
          <h2>{site.videoTitle}</h2>
          {site.videos.map((v) => (
            <figure key={v.src} className="vfig">
              <video className="video" controls playsInline preload="metadata" poster={v.poster}>
                <source src={v.src} type="video/mp4" />
              </video>
              <figcaption>{v.caption}</figcaption>
            </figure>
          ))}
        </section>

        <section id="rule">
          <h2>{site.rule.title}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="flag"
            src="/flag.png"
            width={1800}
            height={1200}
            loading="lazy"
            alt="india tricolor flag with xnglo letters: saffron band with consonants, white band with vowels, green band with consonants in another xnglo font"
          />
          <ul className="rule">
            {site.rule.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section id="different">
          <h2>{site.different.title}</h2>
          <ul className="bullets">
            {site.different.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section id="classes">
          <h2>classes</h2>
          <ClassPicker />
        </section>

        <section id="demo">
          <h2>{site.demo.title}</h2>
          <p>{site.demo.text}</p>
          <a
            className="btn"
            href={`https://wa.me/91${site.demo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.demo.buttonLabel}
          </a>
          <p className="muted plain-font">{site.demo.whatsapp}</p>
        </section>

        <section id="donate">
          <h2>donate</h2>
          <Donate />
        </section>

        {hasContact && (
          <section id="contact">
            <h2>contact</h2>
            <ul className="plain">
              {email && <li>email: <a href={`mailto:${email}`}>{email}</a></li>}
              {phone && <li>phone: <a href={`tel:${phone}`}>{phone}</a></li>}
              {address && <li>{address}</li>}
            </ul>
          </section>
        )}
      </main>

      <footer>
        <p>
          {site.links.map((l) => (
            <a key={l.href} href={l.href} className="plain-font" target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </p>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </footer>
    </>
  );
}
