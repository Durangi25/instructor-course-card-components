import InstructorCard from "@/components/InstructorCard";
import CourseCard from "@/components/CourseCard";
import { instructors } from "../data/instructors";
import { courses } from "@/data/courses";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">

      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Learning Platform
        </h1>

        <p className="mt-2 text-gray-500">
          Discover expert instructors and professional courses
        </p>
      </header>

      <div className="mx-auto grid max-w-5xl
  grid-cols-1 items-start justify-items-center
  gap-8 lg:grid-cols-2">

        {instructors.map((instructor) => (
          <InstructorCard
            key={instructor.id}
            instructor={instructor}
          />
        ))}

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}

      </div>

    </main>
  );
}