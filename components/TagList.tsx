interface TagListProps {
  tags: string[];
  variant?: "skill" | "category";
}

export default function TagList({
  tags,
  variant = "skill",
}: TagListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className={`rounded-xl border px-3 py-2
            text-sm font-normal text-[#50535e]
            ${
              variant === "skill"
                ? "bg-[#D1FAE9] border-[#A3D1C2]"
                : "bg-[#83D0C4] border-[#70B6AB]"
            }`}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}