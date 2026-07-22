import "./globals.css";

export const metadata = {
  title: "Hale Bob - Velkommen!",
  description: "Faux Hale Bob storefront for Ask Ella widget testing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="no">
      <body>
        {children}
        {/*
          Ask Ella widget embed.
          For local testing, drop widget.js into /public and it loads from here.
          For production CDN testing, replace src with your Cloudflare Pages URL.
        */}
        <script src="https://ella-widget.onrender.com/ella-widget-no.js"
        data-api-base="https://sizing-api.onrender.com"
        data-api-key="oKPQ_eyT6F1riDlhfxtNW37ss2-lmxYKY2udCoPwLaE" defer></script>
      </body>
    </html>
  );
}
