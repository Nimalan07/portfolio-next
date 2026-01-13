import "../styles/globals.css";
import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <CursorGlow />
      </body>
    </html>
  );
}
