"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/app/context/CartContext";


export default function Navbar(){

  const { cart } = useCart();

  const [scrolled,setScrolled] = useState(false);

  const [lang,setLang] = useState("EN");


  useEffect(()=>{

    function handleScroll(){

      setScrolled(window.scrollY > 40);

    }


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return ()=>{

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  },[]);



  function changeLanguage(){

    const newLang = lang === "EN" ? "AR" : "EN";

    setLang(newLang);


    document.documentElement.dir =
      newLang === "AR" ? "rtl" : "ltr";


    document.documentElement.lang =
      newLang === "AR" ? "ar" : "en";

  }





  return (

    <nav

      className={`

      fixed

      top-8

      left-0

      w-full

      z-50


      transition-all

      duration-500



      ${
        scrolled

        ?

        "bg-black/70 backdrop-blur-xl py-2 shadow-lg"

        :

        "bg-transparent py-5"

      }


      text-white

      `}

    >



      <div

        className="

        max-w-7xl

        mx-auto

        px-6

        flex

        items-center

        justify-between

        "

      >





        <div

          className={`

          flex

          items-center

          ${scrolled ? "gap-5" : "gap-7"}

          transition-all

          duration-500

          `}

        >




          <Link href="/">

            <Image

              src="/elaf-logo-transparent.png"

              alt="ELAF"

              width={scrolled ? 65 : 85}

              height={40}

              className="object-contain"

            />

          </Link>






          <Link href="/" className="text-sm hover:opacity-70 transition">

            {lang === "EN" ? "Home" : "الرئيسية"}

          </Link>





          <Link href="/products" className="text-sm hover:opacity-70 transition">

            {lang === "EN" ? "Collection" : "المجموعة"}

          </Link>





          <Link href="/#about" className="text-sm hover:opacity-70 transition">

            {lang === "EN" ? "About" : "عن ELAF"}

          </Link>



        </div>







        <div

          className={`

          flex

          items-center

          ${scrolled ? "gap-4" : "gap-6"}

          `}

        >






          <Link href="/cart" className="text-sm hover:opacity-70 transition">

            {lang === "EN"

            ? `Cart (${cart.length})`

            : `السلة (${cart.length})`

            }

          </Link>







          <Link href="/login" className="text-sm hover:opacity-70 transition">

            {lang === "EN" ? "Login" : "تسجيل الدخول"}

          </Link>








          <button

            onClick={changeLanguage}

            className="

            text-xs

            border

            border-white/40

            px-3

            py-1

            rounded-full

            hover:bg-white

            hover:text-black

            transition

            "

          >

            {lang}

          </button>






        </div>





      </div>



    </nav>


  );

}