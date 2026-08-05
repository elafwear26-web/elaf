"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function EditProductForm({

  product,

}: {

  product: {

    id: number;

    name: string;

    price: number;

    old_price: number | null;

    sale_price: number | null;

    description: string;

    fabric: string;

    fit: string;

    sizes: string;

    stock: number;

    image_url: string;

  };

}) {


  const router = useRouter();



  const [form, setForm] = useState({

    name: product.name,

    price: product.price,

    old_price: product.old_price || "",

    sale_price: product.sale_price || "",

    description: product.description || "",

    fabric: product.fabric || "",

    fit: product.fit || "Oversized",

    sizes: product.sizes || "",

    stock: product.stock || 0,

  });



  const [image, setImage] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);





  function handleChange(

    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>

  ) {


    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });


  }







  async function updateProduct() {


    try {


      setLoading(true);



      let imageUrl = product.image_url;






      if (image) {



        const fileName = `${Date.now()}-${image.name}`;





        const { error: uploadError } = await supabase.storage

          .from("products")

          .upload(fileName, image);





        if (uploadError) {

          throw uploadError;

        }





        const { data } = supabase.storage

          .from("products")

          .getPublicUrl(fileName);





        imageUrl = data.publicUrl;



      }







      const { error } = await supabase

        .from("products")

        .update({

          name: form.name,

          price: Number(form.price),


          old_price: form.old_price

          ? Number(form.old_price)

          : null,


          sale_price: form.sale_price

          ? Number(form.sale_price)

          : null,


          description: form.description,

          fabric: form.fabric,

          fit: form.fit,

          sizes: form.sizes,

          stock: Number(form.stock),


          image_url: imageUrl,

          images: [imageUrl],

        })

        .eq("id", product.id);      if (error) {

        throw error;

      }






      alert("Product updated successfully");



      router.push("/admin/products");

      router.refresh();






    } catch (error: any) {


      alert(error.message);


    } finally {


      setLoading(false);


    }


  }








  return (

    <div className="bg-white rounded-2xl p-8 max-w-3xl space-y-5">





      <div>


        <p className="mb-3 font-medium">
          Current Image
        </p>


        <img

          src={product.image_url}

          alt={product.name}

          className="w-32 h-32 object-cover rounded-xl"

        />


      </div>






      <input

        type="file"

        accept="image/*"

        onChange={(e) =>

          setImage(e.target.files?.[0] || null)

        }

        className="w-full border p-4 rounded-xl"

      />







      <input

        name="name"

        value={form.name}

        onChange={handleChange}

        placeholder="Product Name"

        className="w-full border p-4 rounded-xl"

      />







      <input

        name="price"

        value={form.price}

        onChange={handleChange}

        placeholder="Price"

        className="w-full border p-4 rounded-xl"

      />






      <input

        name="old_price"

        value={form.old_price}

        onChange={handleChange}

        placeholder="Old Price"

        className="w-full border p-4 rounded-xl"

      />






      <input

        name="sale_price"

        value={form.sale_price}

        onChange={handleChange}

        placeholder="Sale Price"

        className="w-full border p-4 rounded-xl"

      />







      <textarea

        name="description"

        value={form.description}

        onChange={handleChange}

        placeholder="Description"

        className="w-full border p-4 rounded-xl h-32"

      />







      <input

        name="fabric"

        value={form.fabric}

        onChange={handleChange}

        placeholder="Fabric"

        className="w-full border p-4 rounded-xl"

      />







      <input

        name="fit"

        value={form.fit}

        onChange={handleChange}

        placeholder="Fit"

        className="w-full border p-4 rounded-xl"

      />







      <input

        name="sizes"

        value={form.sizes}

        onChange={handleChange}

        placeholder="Sizes"

        className="w-full border p-4 rounded-xl"

      />







      <input

        name="stock"

        value={form.stock}

        onChange={handleChange}

        placeholder="Stock"

        className="w-full border p-4 rounded-xl"

      />








      <button

        onClick={updateProduct}

        disabled={loading}

        className="w-full bg-black text-white py-4 rounded-xl"

      >

        {loading ? "Saving..." : "Save Changes"}

      </button>




    </div>

  );

}