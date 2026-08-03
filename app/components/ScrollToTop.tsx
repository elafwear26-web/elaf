"use client";

import { useEffect, useState } from "react";


export default function ScrollToTop(){


  const [show,setShow] = useState(false);



  useEffect(()=>{


    function handleScroll(){

      setShow(window.scrollY > 500);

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






  function scrollTop(){


    window.scrollTo({

      top:0,

      behavior:"smooth"

    });


  }






  if(!show) return null;






  return (


    <button


      onClick={scrollTop}


      aria-label="Back to top"


      className="

      fixed

      bottom-6

      right-6

      z-[999]



      w-12

      h-12



      rounded-full



      bg-black/40

      backdrop-blur-xl



      border

      border-white/30



      shadow-[0_10px_40px_rgba(0,0,0,0.25)]



      flex

      items-center

      justify-center



      text-white



      hover:bg-black/70

      hover:scale-110



      transition-all

      duration-500



      "


    >





      <svg


        width="22"


        height="22"


        viewBox="0 0 24 24"


        fill="none"


        stroke="currentColor"


        strokeWidth="2.5"


        strokeLinecap="round"


        strokeLinejoin="round"


      >



        <path d="M12 19V5"/>


        <path d="M6 11l6-6 6 6"/>



      </svg>





    </button>


  );


}