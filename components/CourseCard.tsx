"use client";

import { useState } from "react";
import Image from "next/image";
import { Bookmark, Star, Users, Signal } from "lucide-react";
import { Course } from "@/types";
import TagList from "./TagList";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {

  const [isBookmarked, setIsBookmarked] = useState(false);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  return (
    <article className="w-full max-w-md rounded-[26px] border border-gray-200 bg-white p-6 shadow-sm">

      <div className="relative aspect-[1.88] overflow-hidden rounded-2xl">

        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />

        <span className="absolute left-4 top-4 rounded-xl bg-[#10CC78] px-5 py-2 text-sm font-bold text-black">
          {course.label}
        </span>

        
          <button
  type="button"
  aria-label={
    isBookmarked ? "Remove bookmark" : "Bookmark course"
  }
  aria-pressed={isBookmarked}
  onClick={() => setIsBookmarked((previous) => !previous)}
  className="absolute right-3 top-3 flex h-12 w-12
    items-center justify-center rounded-full
    bg-white/90 text-[#10CC78]
    transition-colors duration-200 hover:bg-emerald-50"
>
  <Bookmark
    size={25}
    fill={isBookmarked ? "currentColor" : "none"}
  />
</button>

        <span className="absolute bottom-2 right-3
          rounded bg-black/40 px-2 py-1 text-sm font-semibold text-white">
          {course.language}
        </span>

      </div>

      <div className="mt-4 flex items-center gap-3 border-t
        border-gray-100 pt-3">

        <Image
          src={course.instructorImage}
          alt={course.instructorName}
          width={44}
          height={44}
          className="h-11 w-11 rounded-full object-cover"
        />

        <p className="text-base text-[#50535E]">
          {course.instructorName} · {course.instructorTitle}
        </p>

      </div>

      <h2 className="mt-3 line-clamp-2 text-2xl font-bold leading-snug text-[#151B2B]">
        {course.title}
      </h2>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#50535E]">

        <span className="flex items-center gap-1">
          <Star size={17} className="fill-teal-700 text-teal-700" />
          <strong>{course.rating}</strong>
          ({course.reviewCount})
        </span>

        <span className="flex items-center gap-1">
          <Users size={17} className="text-teal-700" />
          {course.enrollments.toLocaleString("en-US")} enrolled
        </span>

        <span className="flex items-center gap-1">
          <Signal size={17} className="text-green-700" />
          {course.difficulty}
        </span>

      </div>

      <div className="mt-5">
        <TagList tags={course.skills} />

        <hr className="my-2 border-gray-200" />

        <TagList tags={course.categories} variant="category" />
      </div>

      <div className="mt-6 flex items-baseline gap-3">

        <span className="text-3xl font-bold text-[#151B2B]">
          {formatPrice(course.price)}
        </span>

        <span className="text-lg text-gray-500 line-through">
          {formatPrice(course.originalPrice)}
        </span>

      </div>

    </article>
  );
}