import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'
import { ConvexClientProvider } from "@/components/cnvex-client-provider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Expense Tracker",
  description: "This app is to track all your expenses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          {/* <link rel="icon" href="" /> */}
        </head>
        <body
          className={`${inter.className}`}
        >
          {/* <ConvexClientProvider> */}
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="bg-blue-50 py-12">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>
                Expense Tracker App
              </p>
            </div>
          </footer>
          {/* </ConvexClientProvider> */}
        </body>
      </html>
    </ClerkProvider>
  );
}
