"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function AccountPage(){

  const router = useRouter();

  const [user,setUser] = useState<any>(null);
  const [loading,setLoading] = useState(true);


  useEffect(()=>{


    async function getUser(){

      const {
        data:{
          session
        }
      } = await supabase.auth.getSession();



      if(!session){

        router.push("/");

        return;

      }


      setUser(session.user);

      setLoading(false);


    }


    getUser();


  },[router]);





  async function logout(){


    await supabase.auth.signOut();

    router.push("/");

    router.refresh();


  }





  if(loading){

    return (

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





  return (

    <main className="
    min-h-screen
    flex
    items-center
    justify-center
    bg-black
    text-white
    ">


      <div className="
      text-center
      space-y-6
      ">


        <h1 className="
        text-3xl
        font-bold
        ">

          My Account

        </h1>



        <p>

          {user?.email}

        </p>




        <button

        onClick={logout}

        className="
        bg-white
        text-black
        px-6
        py-3
        rounded-full
        "

        >

          Logout

        </button>



      </div>



    </main>

  );


}