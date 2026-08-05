"use client";

import { useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";


export default function AddProductPage() {


  const [product, setProduct] = useState({

    name: "",
    price: "",
    old_price: "",
    sale_price: "",
    description: "",
    fabric: "",
    fit: "Oversized",

    stock_s: "",
    stock_m: "",
    stock_l: "",
    stock_xl: "",
    stock_xxl: "",

  });



  const [images, setImages] = useState<File[]>([]);

  const [previewImages, setPreviewImages] = useState<string[]>([]);


  const [loading, setLoading] = useState(false);




  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {


    setProduct({

      ...product,

      [e.target.name]: e.target.value,

    });


  }







  function handleImages(files:File[]) {


    setImages(files);


    setPreviewImages(

      files.map(file =>

        URL.createObjectURL(file)

      )

    );


  }







  function removeImage(index:number){


    setImages(

      images.filter(

        (_,i)=>i !== index

      )

    );



    setPreviewImages(

      previewImages.filter(

        (_,i)=>i !== index

      )

    );


  }








  async function saveProduct(){


    if(images.length === 0){

      alert("Please select product images");

      return;

    }




    try{


      setLoading(true);



      const imageUrls:string[]=[];





      for(const image of images){


        const fileName =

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




        imageUrls.push(

          data.publicUrl

        );


      }      const {error:insertError}=await supabase

        .from("products")

        .insert({



          name:product.name,


          price:Number(product.price),


          old_price: product.old_price

          ? Number(product.old_price)

          : null,



          sale_price: product.sale_price

          ? Number(product.sale_price)

          : null,



          description:product.description,


          fabric:product.fabric,


          fit:product.fit,




          sizes:[

            "S",

            "M",

            "L",

            "XL",

            "XXL"

          ],




          stock_s:Number(product.stock_s || 0),

          stock_m:Number(product.stock_m || 0),

          stock_l:Number(product.stock_l || 0),

          stock_xl:Number(product.stock_xl || 0),

          stock_xxl:Number(product.stock_xxl || 0),




          image_url:imageUrls[0],


          images:imageUrls,



        });





      if(insertError){

        throw insertError;

      }




      alert("Product saved successfully");






      setProduct({


        name:"",

        price:"",

        old_price:"",

        sale_price:"",

        description:"",

        fabric:"",

        fit:"Oversized",


        stock_s:"",

        stock_m:"",

        stock_l:"",

        stock_xl:"",

        stock_xxl:"",


      });




      setImages([]);

      setPreviewImages([]);






    }catch(error:any){


      alert(error.message);



    }finally{


      setLoading(false);


    }


  }








return (

<main className="min-h-screen bg-[#f7f7f7] p-10">


<section className="max-w-3xl">


<h1 className="text-4xl font-semibold mb-10">

Add Product

</h1>





<div className="bg-white rounded-2xl p-8 space-y-5">







<input
name="name"
placeholder="Product Name"
value={product.name}
onChange={handleChange}
className="w-full border p-4 rounded-xl"
/>





<input
name="price"
placeholder="Price"
value={product.price}
onChange={handleChange}
className="w-full border p-4 rounded-xl"
/>




<input
name="old_price"
placeholder="Old Price (optional)"
value={product.old_price}
onChange={handleChange}
className="w-full border p-4 rounded-xl"
/>




<input
name="sale_price"
placeholder="Sale Price (optional)"
value={product.sale_price}
onChange={handleChange}
className="w-full border p-4 rounded-xl"
/>





<textarea
name="description"
placeholder="Description"
value={product.description}
onChange={handleChange}
className="w-full border p-4 rounded-xl h-32"
/>





<input
name="fabric"
placeholder="Fabric"
value={product.fabric}
onChange={handleChange}
className="w-full border p-4 rounded-xl"
/>





<input
name="fit"
placeholder="Fit"
value={product.fit}
onChange={handleChange}
className="w-full border p-4 rounded-xl"
/>





<h2 className="text-xl font-semibold">

Stock Quantity

</h2>





<div className="grid grid-cols-2 gap-4">


{

[
"stock_s",
"stock_m",
"stock_l",
"stock_xl",
"stock_xxl"
].map((item)=>(


<input

key={item}

name={item}

placeholder={item.toUpperCase()}

value={(product as any)[item]}

onChange={handleChange}

className="border p-4 rounded-xl"

/>


))

}



</div>






<h2 className="text-xl font-semibold mt-6">

Product Images

</h2>





<input

type="file"

accept="image/*"

multiple

onChange={(e)=>{

handleImages(

Array.from(e.target.files || [])

);

}}

className="w-full border p-4 rounded-xl"

/>








{
previewImages.length > 0 && (

<div className="grid grid-cols-3 gap-4 mt-5">


{

previewImages.map((img,index)=>(


<div

key={img}

className="relative h-32 rounded-xl overflow-hidden border"

>


<Image

src={img}

alt="preview"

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

×

</button>




</div>


))


}


</div>

)

}







<button

onClick={saveProduct}

disabled={loading}

className="
w-full
bg-black
text-white
py-4
rounded-xl
"

>


{

loading

?

"Saving..."

:

"Save Product"

}


</button>







</div>


</section>


</main>

);


}