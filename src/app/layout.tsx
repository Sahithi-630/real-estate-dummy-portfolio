import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gowtami Devarenti | Luxury Real Estate Consultant",
  description: "Elite property consultant at Mayookha Luxury Estates. Discover ultra-luxury villas, premium high-rises, and prime real estate investment opportunities in Jubilee Hills, Banjara Hills, Gachibowli, and Kokapet.",
  keywords: "Gowtami Devarenti, Mayookha Luxury Estates, Hyderabad Luxury Real Estate, Premium Villas Hyderabad, Kokapet High Rise, Jubilee Hills Properties, Real Estate Consultant",
  authors: [{ name: "Gowtami Devarenti" }],
  openGraph: {
    title: "Gowtami Devarenti | Luxury Real Estate Consultant",
    description: "Elite property consulting at Mayookha Luxury Estates. Discover high-end premium villas and real estate investments in prime locations.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
