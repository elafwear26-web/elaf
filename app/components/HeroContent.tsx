"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


export default function HeroContent(){


  const [show,setShow] = useState(false);

  const [lang,setLang] = useState("EN");



  useEffect(()=>{


    const timer = setTimeout(()=>{

      setShow(true);

    },300);



    const currentLang =
      document.documentElement.lang || "en";


    setLang(
      currentLang === "ar" ? "AR" : "EN"
    );



    return ()=>clearTimeout(timer);


  },[]);




  useEffect(()=>{


    function updateLanguage(){

      setLang(

        document.documentElement.lang === "ar"

        ? "AR"

        : "EN"

      );

    }


    window.addEventListener(
      "languagechange",
      updateLanguage
    );


    return ()=>{

      window.removeEventListener(
        "languagechange",
        updateLanguage
      );

    };


  },[]);






  return (


    <div

      className="
      relative
      z-10
      h-full
      flex
      items-center
      justify-center
      text-center
      text-white
      "

    >



      <div

        className={`

        flex

        flex-col

        items-center

        transition-all

        duration-1000



        ${
          show

          ?

          "opacity-100 translate-y-0"

          :

          "opacity-0 translate-y-10"

        }

        `}

      >





        <div

          className="
          -translate-y-20
          flex
          flex-col
          items-center
          "

        >



          <p

            className="
            tracking-[6px]
            text-sm
            mb-2
            "

          >

            {lang === "EN"

            ? "PREMIUM WEAR"

            : "ملابس فاخرة"

            }

          </p>






          <Image

            src="/elaf-logo-transparent.png"

            alt="ELAF Logo"

            width={220}

            height={90}

            priority

            className="object-contain"

          />


        </div>








        <div

          className="
          mt-14
          "

        >





          <p

            className="
            max-w-md
            text-lg
            text-gray-200
            leading-relaxed
            "

          >

            {lang === "EN"

            ?

            "A new vision of luxury clothing. Crafted with identity, simplicity and elegance."

            :

            "رؤية جديدة للملابس الفاخرة، مصممة بالهوية والبساطة والأناقة."

            }


          </p>









          <Link

            href="#collection"

            className="

            mt-8

            inline-block

            border

            border-white

            px-10

            py-3

            rounded-full

            tracking-widest

            text-sm

            hover:bg-white

            hover:text-black

            transition-all

            duration-500

            "

          >

            {lang === "EN"

            ?

            "View Products"

            :

            "عرض المنتجات"

            }


          </Link>






        </div>






      </div>






    </div>


  );

}