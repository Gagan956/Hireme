import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import ResponsiveNavbar from "./components/Home/Navbar/ResponsiveNavbar";
import Provider from "./components/HOC/Provider";
import Footer from "./components/Home/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";

const font = Roboto({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Job Portal | Hireme",
  description: "This is a job portal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>
        <Provider>
          <ResponsiveNavbar />
          {/* Push content below navbar */}
          <main className="pt-[12vh]">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </Provider>
      </body>
    </html>
  );
}
