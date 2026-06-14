import Navbar from "@/components/layout/Navbar";
import "./globals.css";
import "./globals.css";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Ai Attendance System",
  descreption: "Smart Ai System",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
