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
        <script src="/widget.js" defer></script>
      </body>
    </html>
  );
}
