"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

type Assignment = {
  id: number;
  courseId: number;
  title: string;
  description: string;
  dueDate: string;
};

export default function AssignmentsPage() {
  const router = useRouter();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.push("/login");
      return;
    }

    async function getAssignments() {
      const response = await fetch(
        "http://localhost:5122/api/Assignments"
      );

      if (response.ok) {
        const data = await response.json();
        setAssignments(data);
      }

      setLoading(false);
    }

    getAssignments();
  }, [router]);

  if (loading) {
    return <p className="p-8">Laddar...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="ml-60 p-8">
        <h1 className="mb-2 text-3xl font-bold">Assignments</h1>

        <p className="mb-8 text-gray-500">
          Här hittar du dina uppgifter.
        </p>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 h-2 w-12 rounded bg-orange-500" />

              <h2 className="text-xl font-bold">
                {assignment.title}
              </h2>

              <p className="mt-2 text-gray-600">
                {assignment.description}
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Course ID: {assignment.courseId}
              </p>

              <p className="text-sm text-gray-500">
                Deadline:{" "}
                {new Date(assignment.dueDate).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}