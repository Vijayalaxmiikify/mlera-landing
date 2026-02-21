import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "MLera — Learn ML the Structured Way",
  description: "MLera is a structured Machine Learning teaching platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sora.variable}>
      <body className="bg-[#080C10] text-[#E8EDF2] font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}