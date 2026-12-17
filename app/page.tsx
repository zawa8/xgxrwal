import ClassPicker from "@/components/ClassPicker";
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
          <p className="lead">{site.about}</p>
          <a className="btn" href="#donate">donate</a>
        </section>

        <section id="classes">
          <h2>classes</h2>
          <ClassPicker />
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

      <footer>© {new Date().getFullYear()} {site.name}</footer>
    </>
  );
}
