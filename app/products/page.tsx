import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";


export default async function ProductsPage() {


  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });



  if (error) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        Error loading products

      </div>

    );

  }



  return (

    <main className="bg-white min-h-screen text-black">


      {/* HEADER */}

      <section className="pt-32 pb-16 text-center px-6">


        <p className="text-gray-400 tracking-[6px] text-sm uppercase">

          ELAF COLLECTION

        </p>


        <h1 className="text-5xl md:text-7xl font-serif mt-5">

          The Collection

        </h1>


        <p className="text-gray-500 mt-5 max-w-xl mx-auto">

          Designed with simplicity, comfort and a timeless identity.

        </p>


      </section>





      {/* PRODUCTS */}


      <section className="px-8 pb-28">


        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">


          {products?.map((product) => (


            <Link

              key={product.id}

              href={`/product/${product.id}`}

              className="
              group
              "

            >


              <div className="
              overflow-hidden
              rounded-2xl
              bg-gray-100
              ">


                <Image

                  src={product.image_url}

                  alt={product.name}

                  width={600}

                  height={600}

                  className="
                  w-full
                  h-[420px]
                  object-cover
                  group-hover:scale-105
                  transition
                  duration-500
                  "

                />


              </div>



              <div className="mt-5">


                <h2 className="text-lg font-medium">

                  {product.name}

                </h2>


                <p className="mt-2 text-gray-600">

                  EGP {product.price}

                </p>


              </div>


            </Link>


          ))}


        </div>


      </section>


    </main>

  );

}