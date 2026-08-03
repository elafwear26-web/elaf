"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/app/context/CartContext";


export default function Navbar(){

  const { cart } = useCart();

  const [scrolled,setScrolled] = useState(false);
  const [open,setOpen] = useState(false);
  const [lang,setLang] = useState("EN");


  useEffect(()=>{

    const handleScroll = ()=>{
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll",handleScroll);

    return ()=>window.removeEventListener("scroll",handleScroll);

  },[]);



  function changeLanguage(){

    const newLang = lang === "EN" ? "AR" : "EN";

    setLang(newLang);

    document.documentElement.dir =
      newLang === "AR" ? "rtl" : "ltr";

  }



  return (

<nav

className={`
fixed
top-0
left-0
w-full
z-50
transition-all
duration-500
text-white

${
scrolled
?
"bg-black/80 backdrop-blur-xl py-3"
:
"bg-transparent py-5"
}

`}

>


<div className="
max-w-7xl
mx-auto
px-5
flex
items-center
justify-between
">


<Link href="/">

<Image

src="/elaf-logo-transparent.png"

alt="ELAF"

width={75}

height={40}

className="object-contain"

/>

</Link>



{/* Desktop */}

<div className="
hidden
md:flex
items-center
gap-8
text-sm
">


<Link href="/">Home</Link>

<Link href="/products">Collection</Link>

<Link href="/#about">About</Link>


</div>





<div className="
hidden
md:flex
items-center
gap-5
text-sm
">


<Link href={`/cart`}>
Cart ({cart.length})
</Link>


<Link href="/login">
Login
</Link>


<button

onClick={changeLanguage}

className="
border
border-white/40
px-3
py-1
rounded-full
"

>

{lang}

</button>


</div>





{/* Mobile Button */}

<button

onClick={()=>setOpen(!open)}

className="
md:hidden
text-2xl
"

>

☰

</button>


</div>





{/* Mobile Menu */}

{
open &&

<div className="
md:hidden
bg-black/90
backdrop-blur-xl
px-6
py-8
space-y-6
text-center
">


<Link onClick={()=>setOpen(false)} href="/">
Home
</Link>


<Link onClick={()=>setOpen(false)} href="/products">
Collection
</Link>


<Link onClick={()=>setOpen(false)} href="/#about">
About
</Link>


<Link onClick={()=>setOpen(false)} href="/cart">
Cart ({cart.length})
</Link>


<Link onClick={()=>setOpen(false)} href="/login">
Login
</Link>


<button
onClick={changeLanguage}
className="
border
border-white/40
px-4
py-2
rounded-full
"
>
{lang}
</button>


</div>

}


</nav>


  );

}