"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function AccountPage(){

  const router = useRouter();

  const [user,setUser] = useState<any>(null);
  const [profile,setProfile] = useState<any>(null);
  const [loading,setLoading] = useState(true);



  useEffect(()=>{


    async function getAccount(){


      const {
        data:{
          session
        }

      } = await supabase.auth.getSession();




      if(!session){

        router.push("/login");

        return;

      }




      setUser(session.user);





      const {
        data,
        error

      } = await supabase

      .from("profiles")

      .select("*")

      .eq("id",session.user.id)

      .single();





      if(!error){

        setProfile(data);

      }





      setLoading(false);



    }



    getAccount();



  },[router]);









  async function logout(){


    await supabase.auth.signOut();


    router.push("/login");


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
        mb-8
        text-center
        ">

          My Account

        </h1>







        <div className="
        space-y-6
        ">





          <div>

            <p className="text-gray-400 text-sm">
              Name
            </p>

            <p className="text-lg font-medium">
              {profile?.full_name || "-"}
            </p>

          </div>






          <div>

            <p className="text-gray-400 text-sm">
              Email
            </p>

            <p className="text-lg font-medium">
              {user?.email || "-"}
            </p>

          </div>






          <div>

            <p className="text-gray-400 text-sm">
              Phone
            </p>

            <p className="text-lg font-medium">
              {profile?.phone || "-"}
            </p>

          </div>






          <div>

            <p className="text-gray-400 text-sm">
              Address
            </p>

            <p className="text-lg font-medium">
              {profile?.address || "-"}
            </p>

          </div>





        </div>









        <Link

        href="/account/edit"

        className="
        block
        text-center
        mt-8
        border
        border-black
        py-4
        rounded-xl
        hover:bg-black
        hover:text-white
        transition
        "

        >

          Edit Profile

        </Link>









        <Link

        href="/account/orders"

        className="
        block
        text-center
        mt-4
        bg-black
        text-white
        py-4
        rounded-xl
        hover:bg-gray-800
        transition
        "

        >

          My Orders

        </Link>









        <button

        onClick={logout}

        className="
        mt-4
        w-full
        bg-gray-100
        text-black
        py-4
        rounded-xl
        hover:bg-black
        hover:text-white
        transition
        "

        >

          Logout

        </button>






      </div>


    </main>


  );


}