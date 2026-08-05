"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function SignupPage(){

  const router = useRouter();


  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [fullName,setFullName] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");

  const [loading,setLoading] = useState(false);





  async function signupGoogle(){


    const { error } = await supabase.auth.signInWithOAuth({

      provider:"google",

      options:{

        redirectTo:

        `${window.location.origin}/auth/callback`

      }

    });



    if(error){

      alert(error.message);

    }


  }







  async function createAccount(){


    setLoading(true);



    const {

      data: existingUser

    } = await supabase.auth.signInWithPassword({

      email,

      password,

    });



    if(existingUser.user){


      alert(

        "An account already exists with this email. Please login."

      );


      setLoading(false);

      return;


    }







    const {

      data,

      error

    } = await supabase.auth.signUp({

      email,

      password,


      options:{

        data:{

          full_name:fullName,

          phone,

          address,

        }

      }


    });





    if(error){


      alert(error.message);

      setLoading(false);

      return;


    }





    if(data.user){


      const { error:profileError } = await supabase

      .from("profiles")

      .insert({

        id:data.user.id,

        full_name:fullName,

        phone,

        address,

      });





      if(profileError){

        alert(profileError.message);

        setLoading(false);

        return;

      }



    }





    alert(

      "Account created successfully. Please login."

    );



    router.push("/login");



    setLoading(false);



  }









  return (

    <main className="

    min-h-screen

    flex

    items-center

    justify-center

    bg-[#f7f7f7]

    px-6

    ">


      <div className="

      bg-white

      w-full

      max-w-md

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

          Create Account

        </h1>







        <button

        onClick={signupGoogle}

        className="

        w-full

        border

        border-gray-200

        py-4

        rounded-xl

        flex

        items-center

        justify-center

        gap-3

        hover:bg-gray-50

        transition

        "

        >


          <img

          src="/google.png"

          alt="Google"

          className="w-5 h-5"

          />


          Continue with Google


        </button>







        <div className="

        flex

        items-center

        gap-4

        my-6

        ">


          <div className="h-px bg-gray-200 flex-1"/>


          <span className="text-gray-400 text-sm">

            OR

          </span>


          <div className="h-px bg-gray-200 flex-1"/>


        </div>








        <input

        type="text"

        placeholder="Full Name"

        value={fullName}

        onChange={(e)=>setFullName(e.target.value)}

        className="

        w-full

        border

        p-4

        rounded-xl

        mb-4

        "

        />







        <input

        type="tel"

        placeholder="Phone"

        value={phone}

        onChange={(e)=>setPhone(e.target.value)}

        className="

        w-full

        border

        p-4

        rounded-xl

        mb-4

        "

        />








        <input

        type="text"

        placeholder="Address"

        value={address}

        onChange={(e)=>setAddress(e.target.value)}

        className="

        w-full

        border

        p-4

        rounded-xl

        mb-4

        "

        />









        <input

        type="email"

        placeholder="Email"

        value={email}

        onChange={(e)=>setEmail(e.target.value)}

        className="

        w-full

        border

        p-4

        rounded-xl

        mb-4

        "

        />








        <input

        type="password"

        placeholder="Password"

        value={password}

        onChange={(e)=>setPassword(e.target.value)}

        className="

        w-full

        border

        p-4

        rounded-xl

        mb-6

        "

        />









        <button

        onClick={createAccount}

        disabled={loading}

        className="

        w-full

        bg-black

        text-white

        py-4

        rounded-xl

        hover:bg-gray-800

        "

        >

          {

          loading

          ?

          "Creating..."

          :

          "Create Account"

          }


        </button>








        <p className="

        text-center

        text-gray-500

        mt-6

        ">


          Already have an account?


          <Link

          href="/login"

          className="

          text-black

          ml-2

          font-medium

          "

          >

            Login

          </Link>


        </p>





      </div>


    </main>

  );


}