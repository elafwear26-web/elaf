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
    top-0
    left-0
    w-full
    z-50
    transition-all
    duration-500
    text-white

    ${
      scrolled

      ?

      "bg-black/80 backdrop-blur-xl py-3 shadow-lg"

      :

      "bg-transparent py-5"

    }

    `}

    >




      <div

      className="

      max-w-7xl
      mx-auto
      px-4
      sm:px-6
      flex
      items-center
      justify-between

      "

      >






        <div

        className="

        flex
        items-center
        gap-5
        sm:gap-8

        "

        >




          <Link href="/">

            <Image

            src="/elaf-logo-transparent.png"

            alt="ELAF"

            width={75}

            height={40}

            className="object-contain"

            />

          </Link>








          <div

          className="

          hidden
          md:flex
          items-center
          gap-7
          text-sm

          "

          >



            <Link

            href="/"

            className="hover:opacity-60 transition"

            >

              Home

            </Link>





            <Link

            href="/products"

            className="hover:opacity-60 transition"

            >

              Collection

            </Link>





            <Link

            href="/#about"

            className="hover:opacity-60 transition"

            >

              About

            </Link>



          </div>





        </div>









        <div

        className="

        flex
        items-center
        gap-3
        sm:gap-5
        text-xs
        sm:text-sm

        "

        >





          <Link

          href="/cart"

          className="hover:opacity-60 transition"

          >

            Cart ({cart.length})

          </Link>







          <Link

          href="/account/orders"

          className="hover:opacity-60 transition"

          >

            Orders

          </Link>







          <Link

          href="/account"

          className="hover:opacity-60 transition"

          >

            Account

          </Link>







          <button

          onClick={changeLanguage}

          className="

          border
          border-white/40
          px-3
          py-1
          rounded-full
          text-xs

          "

          >

            {lang}

          </button>






        </div>





      </div>





    </nav>


  );


}