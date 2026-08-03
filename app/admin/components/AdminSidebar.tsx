"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";


export default function AdminSidebar() {

  const pathname = usePathname();

  const router = useRouter();


  async function logout() {

    await supabase.auth.signOut();

    router.push("/admin/login");

    router.refresh();

  }


  const links = [

    {
      name: "Dashboard",
      href: "/admin/dashboard"
    },

    {
      name: "Products",
      href: "/admin/dashboard/products"
    },

    {
      name: "Orders",
      href: "/admin/dashboard/orders"
    },

    {
      name: "Inventory",
      href: "/admin/dashboard/inventory"
    },

    {
      name: "Settings",
      href: "/admin/dashboard/settings"
    }

  ];


  return (

    <aside className="w-64 min-h-screen bg-black text-white p-6">

      <h1 className="text-2xl font-bold mb-10">
        ELAF ADMIN
      </h1>


      <nav className="space-y-3">

        {
          links.map((link) => (

            <Link

              key={link.href}

              href={link.href}

              className={`
                block px-4 py-3 rounded-lg transition
                ${
                  pathname === link.href
                  ? "bg-white text-black"
                  : "hover:bg-gray-800"
                }
              `}

            >

              {link.name}

            </Link>

          ))
        }


      </nav>


      <button

        onClick={logout}

        className="mt-10 w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg"

      >

        Logout

      </button>


    </aside>

  );

}