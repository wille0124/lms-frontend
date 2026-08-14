"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const response = await fetch(
      "http://localhost:5025/login?useCookies=false",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    if (!response.ok) {
      setMessage("Fel e-post eller lösenord.");
      return;
    }

    const data = await response.json();

    localStorage.setItem("accessToken", data.accessToken);

    router.push("/courses");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow">
        <h1 className="mb-2 text-3xl font-bold">Login</h1>

        <p className="mb-6 text-gray-600">
          Logga in på Shiko LMS
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block font-medium">
              E-post
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="test@test.se"
              required
            />
          </div>

          <div>
            <label className="mb-1 block font-medium">
              Lösenord
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Lösenord"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-black p-3 font-medium text-white"
          >
            Logga in
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-red-600">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}