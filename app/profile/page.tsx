"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

type User = {
  id: string;
  email: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.push("/login");
      return;
    }

    async function getUser() {
      const response = await fetch(
        "http://localhost:5025/api/Users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    }

    getUser();
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="ml-60 p-8">
        <h1 className="mb-2 text-3xl font-bold">Profile</h1>

        <p className="mb-8 text-gray-500">
          Information om ditt konto.
        </p>

        {user && (
          <div className="max-w-lg rounded-xl border bg-white p-6 shadow-sm">
            <p className="mb-2">
              <strong>E-post:</strong> {user.email}
            </p>

            <p className="text-sm text-gray-500">
              User ID: {user.id}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}