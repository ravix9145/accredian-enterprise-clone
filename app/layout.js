import "./globals.css";

export const metadata = {
  title: "Accredian Enterprise | Corporate Upskilling, Co-Certified with IITs & IIMs",
  description:
    "Accredian Enterprise partners with engineering and L&D leaders to design outcome-driven upskilling programs in Generative AI, Data Science, Product, and Leadership — co-certified with premier institutes.",
  keywords: [
    "enterprise upskilling",
    "corporate training",
    "Generative AI training",
    "L&D platform",
    "Accredian",
  ],
  openGraph: {
    title: "Accredian Enterprise | Corporate Upskilling at Scale",
    description:
      "Outcome-driven learning programs for enterprise teams, co-designed with premier institutes.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
