import Donate from "@/components/Donate";
import { site } from "@/lib/site";

export default function Home() {
  const { email, phone, address } = site.contact;
  const hasContact = email || phone || address;

  return (
    <>
      <header className="hero">
        <h1>{site.name}</h1>
        <p>{site.tagline}</p>
        <nav>
          <a href="#classes">classes</a>
          <a href="#donate">donate</a>
          {hasContact && <a href="#contact">contact</a>}
        </nav>
      </header>

      <main>
        <section id="about">
          <h2>about</h2>
          <p>{site.about}</p>
        </section>

        <section id="classes">
          <h2>classes</h2>
          {site.classes.length === 0 ? (
            <p className="muted">class details will be added soon.</p>
          ) : (
            <ul className="cards">
              {site.classes.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span className="muted">{c.detail}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="donate">
          <h2>donate</h2>
          <p className="muted">your help keeps the school running. any amount is welcome.</p>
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

      <footer>© {new Date().getFullYear()} {site.name}</footer>
    </>
  );
}
