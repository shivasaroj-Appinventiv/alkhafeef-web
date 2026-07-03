"use client";

import Image from "next/image";
import Link from "next/link";
import type { SearchCategoryResult, TopSearchMenuItem } from "@/types/search";

type Category = TopSearchMenuItem | SearchCategoryResult;

interface Props {
  category: Category;
  lang?: "en" | "ar";
  onSelect?: (category: Category) => void;
}

export default function SearchCategoryCard({
  category,
  lang = "en",
  onSelect,
}: Props) {
  const title =
    lang === "ar" ? category.titleArabic : category.titleEnglish;
  const imageSrc =
    category.menuImageUrl?.trim() || "/images/alkhafeef_logo.png";

  const content = (
    <article className="group cursor-pointer rounded-3xl bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-56 items-center justify-center rounded-2xl bg-[#F7F2E8]">
        <Image
          src={imageSrc}
          alt={title}
          width={180}
          height={180}
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="px-4 pb-4">
        <h3 className="line-clamp-2 text-small font-bold text-[#42695a]">
          {title}
        </h3>
      </div>
    </article>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={() => onSelect(category)} className="text-left">
        {content}
      </button>
    );
  }

  return <Link href={`/explore-menu/${category._id}`}>{content}</Link>;
}
