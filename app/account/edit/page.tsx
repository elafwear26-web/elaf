"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function EditProfilePage(){

  const router = useRouter();


  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);


  const [id,setId] = useState("");

  const [fullName,setFullName] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");





  useEffect(()=>{


    async function getProfile(){


      const {

        data:{
          session

        }

      } = await supabase.auth.getSession();





      if(!session){

        router.push("/login");

        return;

      }





      setId(session.user.id);







      const {

        data,

        error

      } = await supabase

      .from("profiles")

      .select("*")

      .eq("id",session.user.id)

      .single();







      // لو حساب Google ومفيش profile نعمل واحد

      if(!data){



        const {

          error:insertError

        } = await supabase

        .from("profiles")

        .insert({

          id:session.user.id,

          full_name:

          session.user.user_metadata?.full_name ||

          session.user.user_metadata?.name ||

          "",


          phone:"",

          address:""

        });





        if(insertError){

          console.log(insertError);

        }




      }






      else{


        setFullName(data.full_name || "");

        setPhone(data.phone || "");

        setAddress(data.address || "");


      }








      setLoading(false);



    }





    getProfile();



  },[router]);












  async function saveProfile(){


    setSaving(true);




    const {

      error

    } = await supabase

    .from("profiles")

    .update({

      full_name:fullName,

      phone:phone,

      address:address,

    })

    .eq("id",id);







    if(error){


      alert(error.message);


      setSaving(false);


      return;


    }






    alert("Profile Updated Successfully");



    router.push("/account");

    router.refresh();



  }









  if(loading){


    return(

      <div className="
      min-h-screen
      flex
      items-center
      justify-center
      ">

        Loading...

      </div>

    );

  }









  return(


    <main className="
    min-h-screen
    bg-[#f7f7f7]
    px-6
    py-32
    ">


      <div className="
      max-w-xl
      mx-auto
      bg-white
      rounded-3xl
      shadow-sm
      p-8
      ">



        <h1 className="
        text-4xl
        font-serif
        text-center
        mb-8
        ">

          Edit Profile

        </h1>








        <input

        value={fullName}

        onChange={(e)=>setFullName(e.target.value)}

        placeholder="Full Name"

        className="
        w-full
        border
        p-4
        rounded-xl
        mb-4
        "

        />








        <input

        value={phone}

        onChange={(e)=>setPhone(e.target.value)}

        placeholder="Phone"

        className="
        w-full
        border
        p-4
        rounded-xl
        mb-4
        "

        />









        <textarea

        value={address}

        onChange={(e)=>setAddress(e.target.value)}

        placeholder="Address"

        className="
        w-full
        border
        p-4
        rounded-xl
        mb-6
        "

        />









        <button

        onClick={saveProfile}

        disabled={saving}

        className="
        w-full
        bg-black
        text-white
        py-4
        rounded-xl
        "

        >

          {
            saving
            ?
            "Saving..."
            :
            "Save Changes"
          }


        </button>






      </div>


    </main>


  );


}