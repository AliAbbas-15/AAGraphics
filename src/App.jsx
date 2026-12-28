import content from "./data/content.json";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

const links = [["home", "Home"], ["my-projects", "My Projects"], ["about", "About"], ["contact", "Contact"]];

export default function App() {
  return (
    <>
      <nav>
        {links.map(([id, name]) => <a key={id} href={"#" + id}>{name}</a>)}
      </nav>

      <section id="home">
        <header className="hero">
          <img src={import.meta.env.BASE_URL + "img/banner.webp"} alt=""
               onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = content.banner; }} />
          <h1>{content.homeTitle}</h1>
        </header>

        <div className="section text">
          <p>{content.homeText}</p>
          <strong>{content.homeSign}</strong>
        </div>

        <div className="section benefits">
          <h2>{content.benefitsTitle}</h2>
          <p>{content.benefitsIntro}</p>
          <ol>{content.benefits.map((b) => <li key={b}>{b}</li>)}</ol>
          <strong>{content.benefitsSign}</strong>
        </div>
      </section>

      <Gallery />

      <section id="about" className="section text">
        <h2>About AA Graphics</h2>
        <img
          src= {import.meta.env.BASE_URL + "img/about.webp"}
          alt="About AA Graphics"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = content.aboutImage;
          }}
        />
        <p>{content.aboutText}</p>
      </section>

      <Contact />
    </>
  );
}
