import "../styles/globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Nimalan Mani M | Portfolio",
  description: "CSE AI-ML Student Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
