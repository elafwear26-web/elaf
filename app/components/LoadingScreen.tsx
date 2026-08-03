"use client";

import Image from "next/image";
import { useEffect, useState } from "react";


export default function LoadingScreen(){


  const [loading,setLoading] = useState(true);

  const [hide,setHide] = useState(false);



  useEffect(()=>{


    const timer = setTimeout(()=>{


      setHide(true);



      setTimeout(()=>{

        setLoading(false);

      },700);



    },1800);




    return ()=>clearTimeout(timer);


  },[]);




  if(!loading) return null;




  return (

    <div

      className={`
      fixed
      inset-0
      z-[9999]
      bg-white
      flex
      flex-col
      items-center
      justify-center
      transition-opacity
      duration-700
      ${hide ? "opacity-0" : "opacity-100"}
      `}

    >



      <div

        className={`
        transition-all
        duration-1000
        ease-out
        ${
          hide
          ? "scale-95 opacity-0"
          : "scale-100 opacity-100"
        }
        `}

      >


        <Image

          src="/elaf-logo-black.png"

          alt="ELAF"

          width={260}

          height={100}

          priority

          className="
          object-contain
          "

        />


      </div>





      <div

        className="
        mt-10
        w-40
        h-[2px]
        bg-gray-200
        overflow-hidden
        "

      >


        <div

          className="
          h-full
          bg-black
          animate-loading-bar
          "

        />


      </div>





    </div>

  );

}