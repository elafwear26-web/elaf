"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


type Product = {

  id: string;

  name: string;

  price: string;

  old_price?: string;

  sale_price?: string;

  image: string;

  images?: string[];

  stock?: number;

};






export default function ProductCard({

  product,

}: {

  product: Product;

}) {



  const images =

    product.images && product.images.length > 0

      ? product.images

      : [product.image];





  const [activeImage,setActiveImage] = useState(0);

  const [nextImage,setNextImage] = useState(0);

  const [fade,setFade] = useState(false);

  const [lang,setLang] = useState("EN");







  useEffect(()=>{


    setLang(

      document.documentElement.lang === "ar"

      ? "AR"

      : "EN"

    );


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









  useEffect(()=>{


    if(images.length <= 1) return;




    const preloadImages = images.map((src)=>{


      const img = new window.Image();

      img.src = src;

      return img;


    });





    return ()=>{


      preloadImages.forEach(img=>{

        img.src = "";

      });


    };


  },[images]);









  useEffect(()=>{


    if(images.length <= 1) return;



    const timer = setInterval(()=>{


      const next =

      (activeImage + 1) % images.length;



      setNextImage(next);


      setFade(true);





      setTimeout(()=>{


        setActiveImage(next);

        setFade(false);


      },700);




    },4000);





    return ()=>clearInterval(timer);



  },[activeImage,images.length]);









  return (


    <div

      className="
      bg-white
      rounded-2xl
      overflow-hidden
      group
      shadow-sm
      hover:shadow-xl
      transition
      duration-500
      "

    >





      <Link href={`/product/${product.id}`}>




        <div

          className="
          relative
          h-[420px]
          bg-[#f3f3f3]
          overflow-hidden
          "

        >





          <Image

            src={images[activeImage]}

            alt={product.name}

            fill

            sizes="
            (max-width:768px) 100vw,
            25vw
            "

            className="
            object-cover
            group-hover:scale-110
            transition
            duration-700
            "

          />







          {images.length > 1 && (


            <Image

              src={images[nextImage]}

              alt={product.name}

              fill

              sizes="
              (max-width:768px) 100vw,
              25vw
              "

              className={`

              object-cover

              absolute

              inset-0

              transition-opacity

              duration-700



              ${
                fade

                ?

                "opacity-100"

                :

                "opacity-0"

              }



              `}

            />


          )}









          <div

            className="
            absolute
            top-5
            left-5
            bg-black
            text-white
            text-xs
            tracking-widest
            px-4
            py-2
            rounded-full
            "

          >

            {lang === "EN" ? "NEW DROP" : "إصدار جديد"}


          </div>







          {

            product.stock === 0 && (


              <div

                className="
                absolute
                inset-0
                bg-black/40
                flex
                items-center
                justify-center
                "

              >

                <span

                  className="
                  text-white
                  tracking-widest
                  "

                >

                  {lang === "EN" ? "SOLD OUT" : "نفذت الكمية"}


                </span>


              </div>


            )

          }






        </div>




      </Link>







      <div className="p-6">







        <h3

          className="
          text-xl
          font-medium
          "

        >

          {product.name}


        </h3>








        <div className="mt-3">


        {

          product.sale_price ? (


            <div className="flex items-center gap-3">


              <span className="
              text-gray-400
              line-through
              "

              >

                {product.old_price}

              </span>




              <span className="
              text-black
              font-semibold
              "

              >

                {product.sale_price}

              </span>



            </div>


          ) : (


            <p className="
            text-gray-500
            "

            >

              {product.price}

            </p>


          )


        }


        </div>







        <Link

          href={`/product/${product.id}`}

          className="
          mt-6
          block
          text-center
          bg-black
          text-white
          py-3
          rounded-xl
          tracking-widest
          text-sm
          hover:bg-gray-800
          transition
          duration-300
          "

        >

          {lang === "EN"

          ?

          "VIEW PRODUCT"

          :

          "عرض المنتج"

          }



        </Link>






      </div>






    </div>


  );


}