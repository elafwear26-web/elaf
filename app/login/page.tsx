"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function LoginPage(){

  const router = useRouter();


  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [loading,setLoading] = useState(false);



  async function loginEmail(){

    console.log("LOGIN BUTTON CLICKED");


    setLoading(true);


    const { data, error } = await supabase.auth.signInWithPassword({

      email,

      password,

    });



    console.log("LOGIN DATA:", data);



    if(error){

      alert(error.message);

      setLoading(false);

      return;

    }



    router.push("/");

    router.refresh();


  }







  async function loginGoogle(){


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







  return (

    <main

      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-[#f7f7f7]
      px-6
      "

    >



      <div

        className="
        bg-white
        w-full
        max-w-md
        rounded-3xl
        shadow-sm
        p-8
        "

      >



        <h1

          className="
          text-4xl
          font-serif
          text-center
          mb-8
          "

        >

          Login

        </h1>






        <button

          onClick={loginGoogle}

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

            className="
            w-5
            h-5
            "

          />



          Continue with Google



        </button>







        <div

          className="
          flex
          items-center
          gap-4
          my-6
          "

        >

          <div className="h-px bg-gray-200 flex-1"/>


          <span className="text-gray-400 text-sm">

            OR

          </span>


          <div className="h-px bg-gray-200 flex-1"/>


        </div>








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
          outline-none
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
          outline-none
          "

        />







        <button

          onClick={loginEmail}

          disabled={loading}

          className="
          w-full
          bg-black
          text-white
          py-4
          rounded-xl
          hover:bg-gray-800
          transition
          "

        >

          {loading ? "Loading..." : "Login"}


        </button>







        <p

          className="
          text-center
          text-gray-500
          mt-6
          "

        >

          Don't have an account?


          <Link

            href="/signup"

            className="
            text-black
            ml-2
            font-medium
            "

          >

            Create Account


          </Link>


        </p>




      </div>


    </main>


  );


}