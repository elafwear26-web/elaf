import ProductClient from "./TestClient";
import { supabase } from "@/lib/supabase";


export default async function ProductPage({

  params,

}: {

  params: Promise<{

    id: string;

  }>;

}) {


  const { id } = await params;



  const { data: product, error } = await supabase

    .from("products")

    .select("*")

    .eq("id", Number(id))

    .single();




  if (error || !product) {


    return (

      <div className="min-h-screen flex items-center justify-center">

        Product Not Found

      </div>

    );

  }





  return (


    <ProductClient


      product={{


        id: product.id.toString(),


        name: product.name,


        price: Number(product.price),


        old_price:

          Number(product.old_price || 0),



        sale_price:

          Number(product.sale_price || 0),



        image: product.image_url,




        images:

          product.images && Array.isArray(product.images)

          ? product.images

          : [product.image_url],





        description:

          product.description || "",




        fabric:

          product.fabric || "",




        fit:

          product.fit || "",





        sizes:

          product.sizes && Array.isArray(product.sizes)

          ? product.sizes

          : [

              "S",

              "M",

              "L",

              "XL",

              "XXL"

            ],





        stock_s:

          Number(product.stock_s || 0),





        stock_m:

          Number(product.stock_m || 0),





        stock_l:

          Number(product.stock_l || 0),





        stock_xl:

          Number(product.stock_xl || 0),





        stock_xxl:

          Number(product.stock_xxl || 0),



      }}


    />

  );


}