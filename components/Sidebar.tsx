"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  function logout() {
    localStorage.removeItem("accessToken");
    router.push("/login");
  }

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-60 flex-col border-r bg-white p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          Shi<span className="text-orange-500">ko</span>
        </h1>

        <p className="text-sm text-gray-500">
          Learning Management
        </p>
      </div>

      <nav className="flex flex-col gap-3">
        <Link
          href="/courses"
          className="rounded-lg px-4 py-3 hover:bg-orange-50"
        >
          Courses
        </Link>

        <Link
          href="/assignments"
          className="rounded-lg px-4 py-3 hover:bg-orange-50"
        >
          Assignments
        </Link>

        <Link
          href="/profile"
          className="rounded-lg px-4 py-3 hover:bg-orange-50"
        >
          Profile
        </Link>
      </nav>

      <button
        onClick={logout}
        className="mt-auto rounded-lg bg-orange-500 px-4 py-3 font-medium text-white"
      >
        Logga ut
      </button>
    </aside>
  );
}