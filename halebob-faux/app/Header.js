import Link from "next/link";
import { menuLinks } from "../lib/products";

const LOGO =
  "https://cdn.sanity.io/images/dpb2a81f/production/b8697f7139eabd782bfbea498e31de86f568f570-229x47.svg?q=100&auto=format";

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="header-logo">
        <img src={LOGO} alt="Hale Bob" />
      </Link>
      <nav className="nav">
        <div className="dropdown">
          <button className="dropdown-trigger">Shop ▾</button>
          <div className="dropdown-menu">
            {menuLinks.map((m) => (
              <Link key={m.slug} href={`/product/${m.slug}`}>
                {m.label}
              </Link>
            ))}
          </div>
        </div>
        <span className="account">Konto</span>
      </nav>
    </header>
  );
}
