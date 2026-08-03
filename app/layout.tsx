import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import LoadingScreen from "@/app/components/LoadingScreen";
import ScrollToTop from "@/app/components/ScrollToTop";
import AnnouncementBar from "@/app/components/AnnouncementBar";
import { CartProvider } from "@/app/context/CartContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {

  title: "ELAF",

  description:
    "Premium clothing brand built around identity, simplicity and modern luxury.",

};



export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {


  return (

    <html lang="en">


      <body

        className={`

        ${geistSans.variable}

        ${geistMono.variable}

        antialiased

        `}

      >



        <CartProvider>



          <AnnouncementBar />



          <LoadingScreen />



          <ScrollToTop />



          {children}



        </CartProvider>



      </body>


    </html>

  );

}