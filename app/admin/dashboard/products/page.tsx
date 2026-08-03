"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";


export default function ProductsAdminPage() {


  const [products, setProducts] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const router = useRouter();



  async function getProducts() {


    const { data, error } = await supabase

      .from("products")

      .select("*")

      .order("id", {
        ascending: false
      });



    if(error){

      console.log(error);

      return;

    }



    setProducts(data || []);

    setLoading(false);


  }





  useEffect(()=>{

    getProducts();

  }, []);





  async function deleteProduct(id:number){


    const confirmDelete = confirm(
      "Are you sure you want to delete this product?"
    );


    if(!confirmDelete) return;



    const { error } = await supabase

      .from("products")

      .delete()

      .eq("id", id);



    if(error){

      alert(error.message);

      return;

    }



    alert("Product Deleted Successfully");



    setProducts((prev)=>

      prev.filter((product)=>

        product.id !== id

      )

    );


    router.refresh();


  }





  if(loading){


    return (

      <div className="min-h-screen flex items-center justify-center">

        Loading Products...

      </div>

    );


  }




  return (


    <main className="min-h-screen bg-white text-black px-8 py-16">


      <div className="max-w-7xl mx-auto">



        <div className="flex justify-between items-center mb-10">


          <h1 className="text-4xl font-semibold">

            Products

          </h1>




          <Link

            href="/admin/dashboard/products/add"

            className="bg-black text-white px-6 py-3 rounded-xl"

          >

            Add Product

          </Link>




        </div>        <div className="grid md:grid-cols-3 gap-8">



          {products.map((product)=>(



            <div

              key={product.id}

              className="border rounded-2xl p-5"

            >





              <div className="relative h-[300px] rounded-xl overflow-hidden bg-gray-100">


                {product.image_url && (

                  <Image

                    src={product.image_url}

                    alt={product.name}

                    fill

                    sizes="(max-width: 768px) 100vw, 33vw"

                    className="object-cover"

                  />

                )}



              </div>





              <h2 className="text-xl font-semibold mt-5">

                {product.name}

              </h2>





              <p className="mt-2">

                EGP {product.price}

              </p>





              <div className="mt-4 text-gray-600">


                <p>
                  S: {product.stock_s}
                </p>


                <p>
                  M: {product.stock_m}
                </p>


                <p>
                  L: {product.stock_l}
                </p>


                <p>
                  XL: {product.stock_xl}
                </p>


              </div>







              <Link

                href={`/admin/dashboard/products/edit/${product.id}`}

                className="block mt-5 text-center bg-black text-white py-3 rounded-xl"

              >

                Edit Product

              </Link>







              <button

                onClick={()=>deleteProduct(product.id)}

                className="w-full mt-3 border border-black py-3 rounded-xl"

              >

                Delete Product

              </button>





            </div>



          ))}



        </div>





      </div>



    </main>


  );


}