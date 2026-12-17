import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./motion.css";
export const metadata = {
  title: "Partner with Mangalayatan University Online | Aligarh",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
