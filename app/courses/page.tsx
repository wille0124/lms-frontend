"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

type Course = {
  id: number;
  title: string;
  description: string;
};

export default function CoursesPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.push("/login");
      return;
    }

    async function getCourses() {
      const response = await fetch("http://localhost:5114/api/Courses");

      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }

      setLoading(false);
    }

    getCourses();
  }, [router]);

  if (loading) {
    return <p className="p-8">Laddar...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="ml-60 p-8">
        <h1 className="mb-2 text-3xl font-bold">Courses</h1>

        <p className="mb-8 text-gray-500">
          Här hittar du dina kurser.
        </p>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 h-2 w-12 rounded bg-orange-500" />

              <h2 className="text-xl font-bold">
                {course.title}
              </h2>

              <p className="mt-2 text-gray-600">
                {course.description}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}