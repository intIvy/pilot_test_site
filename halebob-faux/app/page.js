import Link from "next/link";
import Header from "./Header";
import { menuLinks, products } from "../lib/products";

export default function Home() {
  return (
    <>
      <Header />
      <main className="hero">
        <h1>Velkommen!</h1>
        <p>
          Å bruke Hale Bob handler om mer enn mote, det handler om følelsen.
          (Faux storefront for Ask Ella widget testing.)
        </p>
        <div className="hero-grid">
          {menuLinks.map((m) => {
            const p = products[m.slug];
            return (
              <Link key={m.slug} href={`/product/${m.slug}`} className="hero-card">
                <img src={p.images[0]} alt={p.name} />
                <span>{m.label}</span>
              </Link>
            );
          })}
        </div>
      </main>
      <footer className="footer">
        © Hale Bob — faux test site · Ask Ella / Anthrospecs
      </footer>
    </>
  );
}
