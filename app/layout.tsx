import type { Metadata } from "next";
import "./globals.css";
import { Header } from "../modules/shared/components/Header/Header";
import { Footer } from "../modules/shared/components/Footer/Footer";
import { ThemeProvider } from "../modules/shared/components/ThemeProvider/ThemeProvider";
import { Chatbot } from "../modules/shared/components/Chatbot/Chatbot";
import { InstallButton } from "../modules/shared/components/InstallButton/InstallButton";

export const metadata: Metadata = {
  applicationName: "Mountain Care",
  title: {
    default: "Mountain Care",
    template: "%s - Mountain Care",
  },
  description: "Alternativas saludables y ecológicas para el cuidado de tu piel. Cosmética artesanal a base de qawinca.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mountain Care",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "Mountain Care",
    title: {
      default: "Mountain Care",
      template: "%s - Mountain Care",
    },
    description: "Alternativas saludables y ecológicas para el cuidado de tu piel. Cosmética artesanal a base de qawinca.",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export const viewport = {
  themeColor: "#10b981",
};

import { CartProvider } from "../modules/shared/context/CartContext";
import { CartDrawer } from "../modules/shared/components/Cart/CartDrawer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            <Header />
            <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-6">
              {children}
            </main>
            <Footer />
            <Chatbot />
            <InstallButton />
            <CartDrawer />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
