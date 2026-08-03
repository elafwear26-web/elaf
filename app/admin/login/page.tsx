"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    // ✅ المسار الصحيح
    router.push("/admin/dashboard");
    router.refresh();
  }

  async function googleLogin() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      alert(error.message);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f7] flex items-center justify-center px-6">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-serif text-center mb-8">
          Admin Login
        </h1>

        <button
          onClick={googleLogin}
          className="w-full border py-4 rounded-xl mb-6 flex items-center justify-center gap-3 hover:bg-gray-100 transition"
        >
          <span className="text-lg">G</span>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="h-px bg-gray-200 flex-1" />
          <span className="text-gray-400 text-sm">OR</span>
          <div className="h-px bg-gray-200 flex-1" />
        </div>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-4 rounded-xl mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-4 rounded-xl mb-6"
        />

        <button
          onClick={login}
          disabled={loading}
          className="w-full bg-black text-white py-4 rounded-xl"
        >
          {loading ? "Loading..." : "Login"}
        </button>
      </div>
    </main>
  );
}