import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { RecipeProvider } from "./context/RecipeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Keck's Recipes",
  description: "Modern recipe collection and cooking guide",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <RecipeProvider>
          <div className="app-container">
            <Navbar />
            <main>{children}</main>
          </div>
        </RecipeProvider>
      </body>
    </html>
  );
}