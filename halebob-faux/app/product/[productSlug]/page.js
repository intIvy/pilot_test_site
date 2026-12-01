"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "../../Header";
import { products } from "../../../lib/products";

export default function ProductPage() {
  const { productSlug } = useParams();
  const product = products[productSlug];

  // Simulate Hale Bob's client-side render: content appears after mount,
  // so the widget must use a MutationObserver, not just read initial HTML.
  const [ready, setReady] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [showChart, setShowChart] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (!product) {
    return (
      <>
        <Header />
        <main className="pdp">
          <p className="loading">Produkt ikke funnet.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pdp" data-product-sku={product.sku} data-product-slug={product.slug}>
        <div className="breadcrumb">
          <Link href="/" aria-label="Hjem">⌂</Link>
          <Link href="/" className="crumb-link">{product.category}</Link>
          <span>›</span>
          <span>{product.name}</span>
        </div>

        {!ready ? (
          <>
            <div className="loading">Laster...</div>
            <div className="loading">Laster...</div>
          </>
        ) : (
          <>
            <div className="gallery">
              {product.images.map((src, i) => (
                <img key={i} src={src} alt={`${product.name} ${i + 1}`} />
              ))}
            </div>

            <div className="pdp-info">
              <h1 className="pdp-title">
                {product.name} {product.color}
              </h1>
              <div className="pdp-sub">{product.subtitle}</div>
              <div className="pdp-price">{product.price}</div>

              <div className="size-label">Størrelse</div>
              <div className="size-row" id="size-selector">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? "active" : ""}`}
                    disabled={(product.unavailable || []).includes(s)}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <button className="size-chart-link" onClick={() => setShowChart(true)}>
                Størrelsesdiagram
              </button>

              {/*
                Ask Ella widget mounts here — between the size selector and
                the Add to Bag button. The widget targets #ask-ella-anchor.
              */}
              <div id="ella-anchor"></div>

              <div className="cart-row">
                <button className="add-to-bag" type="submit">
                  Legg i handlekurven
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
                </button>
                <button className="wishlist" aria-label="Legg til i ønskeliste">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
                </button>
              </div>

              <div className="accordion">
                {Object.entries(product.accordions).map(([title, body]) => (
                  <div className="accordion-item" key={title}>
                    <button
                      className="accordion-head"
                      onClick={() =>
                        setOpenAccordion(openAccordion === title ? null : title)
                      }
                    >
                      {title}
                      <span>{openAccordion === title ? "−" : "+"}</span>
                    </button>
                    {openAccordion === title && (
                      <div className="accordion-body">{body}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      {showChart && (
        <div className="modal-overlay" onClick={() => setShowChart(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Størrelsesdiagram — {product.name}</h3>
            <table>
              <thead>
                <tr>
                  {product.sizeChart.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.sizeChart.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="modal-close" onClick={() => setShowChart(false)}>
              Lukk
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        © Hale Bob — faux test site · Ask Ella / Anthrospecs
      </footer>
    </>
  );
}
