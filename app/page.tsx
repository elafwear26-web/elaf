import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import HeroContent from "@/app/components/HeroContent";
import { supabase } from "@/lib/supabase";


export default async function Home() {


  const { data: productsData, error } = await supabase

    .from("products")

    .select("*")

    .order("id", { ascending: false });




  console.log("PRODUCTS:", productsData);





  const products = (productsData || []).map((product) => ({


    id: product.id.toString(),


    name: product.name,


    price: `EGP ${product.price}`,


    image:

      product.image_url ||

      (
        Array.isArray(product.images)

        ? product.images[0]

        : product.images

      ) ||

      "/images/tshirt1.png",




    images:

      Array.isArray(product.images)

      ? product.images

      :

      [

        product.image_url ||

        "/images/tshirt1.png"

      ],




    stock:

      Number(product.stock_s || 0) +

      Number(product.stock_m || 0) +

      Number(product.stock_l || 0) +

      Number(product.stock_xl || 0) +

      Number(product.stock_xxl || 0),



  }));






  return (


    <main className="bg-white text-black">





      <section

        id="top"

        className="
        relative
        h-screen
        w-full
        overflow-hidden
        "

      >





        <Image

          src="/hero.jpg.png"

          alt="ELAF Collection"

          fill

          priority

          quality={90}

          unoptimized

          sizes="100vw"

          className="
          object-cover
          object-[center_40%]
          md:object-center
          "

        />





        <div

          className="
          absolute
          inset-0
          bg-black/35
          "

        />





        <Navbar />





        <HeroContent />





      </section>








      <section

        id="collection"

        className="
        py-24
        px-6
        bg-white
        "

      >




        <div

          className="
          text-center
          mb-16
          "

        >




          <p

            className="
            text-gray-400
            tracking-[6px]
            text-xs
            uppercase
            "

          >

            First Drop

          </p>





          <h2

            className="
            text-5xl
            md:text-6xl
            mt-5
            font-serif
            "

          >

            The Collection

          </h2>





          <p

            className="
            mt-5
            text-gray-500
            max-w-xl
            mx-auto
            "

          >

            Designed with simplicity,
            comfort and a timeless identity.

          </p>





        </div>        <div

          className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-10
          max-w-7xl
          mx-auto
          "

        >





          {products.map((product)=>(


            <ProductCard

              key={product.id}

              product={product}

            />


          ))}





        </div>





      </section>









      <section

        id="about"

        className="
        bg-black
        text-white
        py-16
        px-6
        "

      >




        <div

          className="
          max-w-5xl
          mx-auto
          text-center
          "

        >




          <h2

            className="
            text-4xl
            md:text-5xl
            font-serif
            mb-4
            "

          >

            About ELAF

          </h2>





          <p

            className="
            text-gray-300
            leading-7
            max-w-2xl
            mx-auto
            "

          >

            ELAF is a premium clothing brand built around
            identity, simplicity and modern luxury.

          </p>





        </div>




      </section>








      <section

        className="
        bg-black
        text-white
        py-10
        px-6
        "

      >





        <div

          className="
          max-w-5xl
          mx-auto
          text-center
          "

        >





          <h2

            className="
            text-3xl
            font-serif
            mb-3
            "

          >

            ELAF

          </h2>






          <p

            className="
            text-gray-400
            text-sm
            leading-6
            "

          >

            Premium clothing designed around identity,
            simplicity and timeless elegance.

          </p>





        </div>





      </section>








      <footer

        className="
        bg-black
        border-t
        border-white/10
        py-5
        px-5
        "

      >





        <div

          className="
          max-w-6xl
          mx-auto
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-4
          text-xs
          text-gray-400
          "

        >




          <span

            className="
            text-white
            font-semibold
            tracking-[2px]
            "

          >

            ELAF

          </span>







          <div

            className="
            flex
            gap-4
            "

          >




            <a href="#">

              Instagram

            </a>





            <a href="#">

              TikTok

            </a>





            <a href="#">

              Website

            </a>





          </div>






          <span>

            © 2026

          </span>





        </div>





      </footer>






    </main>


  );


}