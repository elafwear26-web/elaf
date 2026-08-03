"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";


export default function EditProductPage() {


  const params = useParams();

  const router = useRouter();

  const id = params.id as string;



  const [loading,setLoading] = useState(true);



  const [name,setName] = useState("");

  const [price,setPrice] = useState("");

  const [description,setDescription] = useState("");

  const [fabric,setFabric] = useState("");

  const [fit,setFit] = useState("");



  const [stockS,setStockS] = useState("");

  const [stockM,setStockM] = useState("");

  const [stockL,setStockL] = useState("");

  const [stockXL,setStockXL] = useState("");

  const [stockXXL,setStockXXL] = useState("");



  const [images,setImages] = useState<string[]>([]);

  const [newImages,setNewImages] = useState<File[]>([]);

  const [previewImages,setPreviewImages] = useState<string[]>([]);




  useEffect(()=>{

    if(id){

      getProduct();

    }

  },[id]);





  async function getProduct(){


    const {data,error}=await supabase

      .from("products")

      .select("*")

      .eq("id",Number(id))

      .single();



    if(error){

      alert(error.message);

      return;

    }



    setName(data.name);

    setPrice(String(data.price));

    setDescription(data.description || "");

    setFabric(data.fabric || "");

    setFit(data.fit || "");



    setStockS(String(data.stock_s || 0));

    setStockM(String(data.stock_m || 0));

    setStockL(String(data.stock_l || 0));

    setStockXL(String(data.stock_xl || 0));

    setStockXXL(String(data.stock_xxl || 0));



    setImages(

      Array.isArray(data.images)

      ? data.images

      : []

    );



    setLoading(false);


  }





  async function removeImage(index:number){


    const updated = images.filter(

      (_,i)=>i !== index

    );


    setImages(updated);


  }





  function selectNewImages(files:File[]){


    setNewImages(files);


    setPreviewImages(

      files.map(file=>

        URL.createObjectURL(file)

      )

    );


  }





  function removePreviewImage(index:number){


    setNewImages(

      newImages.filter(

        (_,i)=>i !== index

      )

    );


    setPreviewImages(

      previewImages.filter(

        (_,i)=>i !== index

      )

    );


  }





  async function uploadImages(){


    const uploaded:string[]=[];



    for(const image of newImages){


      const fileName=

      `${Date.now()}-${image.name}`;



      const {error}=await supabase.storage

      .from("products")

      .upload(fileName,image);



      if(error){

        throw error;

      }



      const {data}=supabase.storage

      .from("products")

      .getPublicUrl(fileName);



      uploaded.push(

        data.publicUrl

      );


    }



    return uploaded;


  }







  async function updateProduct(){


    try{


      setLoading(true);



      const uploadedImages=

      await uploadImages();



      const finalImages=[

        ...images,

        ...uploadedImages

      ];





      const {error}=await supabase

      .from("products")

      .update({


        name,


        price:Number(price),


        description,


        fabric,


        fit,



        stock_s:Number(stockS),

        stock_m:Number(stockM),

        stock_l:Number(stockL),

        stock_xl:Number(stockXL),

        stock_xxl:Number(stockXXL),



        images:finalImages,


        image_url:

        finalImages[0] || "",



      })

      .eq("id",Number(id));





      if(error){

        throw error;

      }



      alert("Product Updated Successfully");



      router.push("/admin/dashboard/products");



    }

    catch(error:any){


      alert(error.message);


    }

    finally{


      setLoading(false);


    }


  }






  if(loading){


    return(

      <div className="min-h-screen flex items-center justify-center">

        Loading...

      </div>

    );

  }






  return(


    <main className="min-h-screen bg-white text-black px-8 py-16">


      <div className="max-w-3xl mx-auto">



        <h1 className="text-4xl font-semibold mb-10">

          Edit Product

        </h1>





        <h2 className="font-semibold mb-4">

          Current Images

        </h2>



        <div className="grid grid-cols-3 gap-4 mb-8">


          {images.map((img,index)=>(


            <div

            key={img}

            className="relative h-32 rounded-xl overflow-hidden border"

            >


              <Image

              src={img}

              alt="product"

              fill

              className="object-cover"

              />



              <button

              onClick={()=>removeImage(index)}

              className="
              absolute
              top-2
              right-2
              bg-black
              text-white
              w-8
              h-8
              rounded-full
              "

              >

                X

              </button>


            </div>


          ))}


        </div>






        <input

        type="file"

        multiple

        accept="image/*"

        onChange={(e)=>

          selectNewImages(

            Array.from(e.target.files || [])

          )

        }

        className="w-full border p-4 rounded-xl mb-6"

        />





        {previewImages.length > 0 && (

          <div className="grid grid-cols-3 gap-4 mb-8">


            {previewImages.map((img,index)=>(


              <img

              key={img}

              src={img}

              alt="preview"

              className="h-32 w-full object-cover rounded-xl"

              />


            ))}


          </div>

        )}






        <input

        value={name}

        onChange={(e)=>setName(e.target.value)}

        placeholder="Product Name"

        className="w-full border p-4 rounded-xl mb-4"

        />



        <input

        value={price}

        onChange={(e)=>setPrice(e.target.value)}

        placeholder="Price"

        className="w-full border p-4 rounded-xl mb-4"

        />



        <textarea

        value={description}

        onChange={(e)=>setDescription(e.target.value)}

        placeholder="Description"

        className="w-full border p-4 rounded-xl mb-4"

        />



        <input

        value={fabric}

        onChange={(e)=>setFabric(e.target.value)}

        placeholder="Fabric"

        className="w-full border p-4 rounded-xl mb-4"

        />



        <input

        value={fit}

        onChange={(e)=>setFit(e.target.value)}

        placeholder="Fit"

        className="w-full border p-4 rounded-xl mb-4"

        />







        <h2 className="text-xl font-semibold mt-8 mb-4">

          Stock

        </h2>





        <div className="grid grid-cols-2 gap-4">


          <input value={stockS} onChange={(e)=>setStockS(e.target.value)} placeholder="Stock S" className="border p-4 rounded-xl"/>

          <input value={stockM} onChange={(e)=>setStockM(e.target.value)} placeholder="Stock M" className="border p-4 rounded-xl"/>

          <input value={stockL} onChange={(e)=>setStockL(e.target.value)} placeholder="Stock L" className="border p-4 rounded-xl"/>

          <input value={stockXL} onChange={(e)=>setStockXL(e.target.value)} placeholder="Stock XL" className="border p-4 rounded-xl"/>

          <input value={stockXXL} onChange={(e)=>setStockXXL(e.target.value)} placeholder="Stock XXL" className="border p-4 rounded-xl"/>


        </div>







        <button

        onClick={updateProduct}

        disabled={loading}

        className="
        w-full
        mt-10
        bg-black
        text-white
        py-4
        rounded-xl
        "

        >

          {loading ? "Saving..." : "Save Changes"}

        </button>




      </div>


    </main>


  );


}