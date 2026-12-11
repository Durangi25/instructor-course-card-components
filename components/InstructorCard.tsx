"use client";

import { useState } from "react";
import Image from "next/image";
import { Instructor } from "@/types";
import TagList from "./TagList";

interface InstructorCardProps {
  instructor: Instructor;
}

export default function InstructorCard({
  instructor,
}: InstructorCardProps) {

  const [isFollowing, setIsFollowing] = useState(false);

  const followerCount =
    instructor.followers + (isFollowing ? 1 : 0);

  const formatCount = (count: number) =>
    new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(count);

  return (
    <article className="w-full max-w-md overflow-hidden rounded-[26px] border border-gray-200 bg-white shadow-sm">

      <div className="relative h-40 sm:h-44">
        <Image
          src={instructor.bannerImage}
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />
      </div>

      <div className="relative px-6 pb-6">

        <Image
          src={instructor.profileImage}
          alt={instructor.name}
          width={112}
          height={112}
          className="relative mx-auto -mt-24 h-32 w-32 rounded-full border-4 border-[#cbc5ed] object-cover"
        />

        <div className="mt-3 text-center">
          <h2 className="text-2xl font-bold text-[#151B2B]">
            {instructor.name}
          </h2>

          <p className="mt-1 text-lg text-[#50535E]">
            {instructor.title}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#EFFDF6] p-4 text-center">

          <div>
            <p className="text-xl font-bold">
              {formatCount(instructor.enrollments)}
            </p>
            <p className="text-xs sm:text-sm text-gray-500">Enrollments</p>
          </div>

          <div>
            <p
              className="text-xl font-bold"
              title={followerCount.toLocaleString()}
            >
              {formatCount(followerCount)}
            </p>
            <p className="text-xs text-gray-500">Followers</p>
          </div>

          <div>
            <p className="text-xl font-bold">
              {instructor.rating}
            </p>
            <p className="text-xs text-gray-500">
              Rating ({instructor.reviewCount})
            </p>
          </div>
        </div>

        <div className="mt-6">
          <TagList tags={instructor.skills} />

          <hr className="my-2 border-gray-200" />

          <TagList
            tags={instructor.categories}
            variant="category"
          />
        </div>

       <button
  type="button"
  aria-pressed={isFollowing}
  onClick={() => setIsFollowing((previous) => !previous)}
  className={`mt-8 w-full rounded-2xl py-4
    text-lg font-semibold transition-colors duration-200
    ${
      isFollowing
        ? "border border-[#12AA89] bg-emerald-50 text-[#12665C]"
        : "bg-[#12AA89] text-white hover:bg-[#0D8F74]"
    }`}
>
  {isFollowing ? "FOLLOWING" : "FOLLOW"}
</button>

      </div>
    </article>
  );
}