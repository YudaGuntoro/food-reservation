import type { Metadata } from "next";
import "./globals.css";
import "flatpickr/dist/flatpickr.css";
import "./header.css";
import "./contact-badge.css";
import "./cart-button.css";
import "./favorites.css";
import "./featured-menu.css";
import "./catalog.css";
import "./sharing-section.css";
import "./promo.css";
import "./family-gallery.css";
import "./ordering-steps.css";
import "./store-location.css";
import "./footer-contact.css";
import "./reservation.css";
import "./date-picker.css";
import "./payment.css";
import "./gogig-theme.css";
import "./grill-categories.css";
import "./package-selection.css";
import "./bbq-hero.css";
import "./discover-menu.css";
import "./bestseller.css";
import "./marketing.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://grill.nusakaryadigital.com"),
  title: "Gogiggrill — Rasa rumahan, untuk setiap momen",
  description:
    "Reservasi paket BBQ, suki, daging dan perlengkapan grill Gogiggrill untuk acara Anda di Purwakarta.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
