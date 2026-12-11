import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learning Platform | Courses & Instructors",
  description:
    "Discover professional courses and expert instructors through reusable and responsive UI components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}