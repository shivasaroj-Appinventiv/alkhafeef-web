"use client";

import clsx from "clsx";
import Image from "next/image";

export type QueryType = "feedback" | "enquiry" | "complaint";

interface QueryTypeProps {
    value: QueryType;
    onChange: (value: QueryType) => void;
}

const QUERY_TYPES = [
    {
        id: "feedback",
        title: "Feedback",
        iconInActive: "/Icons/Feedback_active.svg",
        iconActive: "/Icons/Feedback_inactive.svg",
    },
    {
        id: "enquiry",
        title: "Enquiry",
        iconInActive: "/Icons/Enquiry_active.svg",
        iconActive: "/Icons/Enquiry_inactive.svg",
    },
    {
        id: "complaint",
        title: "Complaint",
        iconInActive: "/Icons/Complaint_active.svg",
        iconActive: "/Icons/Complaint_inactive.svg",
    },
] as const;

export default function QueryType({
    value,
    onChange,
}: QueryTypeProps) {
    return (
        <div className="flex flex-wrap gap-4">
            {QUERY_TYPES.map((item) => {


                const active = value === item.id;

                return (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onChange(item.id)}
                        className={clsx(
                            "flex w-[170px] items-center gap-3 rounded-2xl border p-1 transition-all duration-200 cursor-pointer",
                            active
                                ? "border-primary bg-[#f26a21] text-white border-[#f26a21]"
                                : "border-gray-200 bg-white text-gray-700 border-gray-200 hover:border-orange-300"
                        )}
                    >
                        <div
                            className={clsx(
                                "flex h-11 w-11 items-center justify-center rounded-xl",
                              
                            )}
                        >

                            <Image

                                src={
                                    active
                                        ? item.iconActive
                                        : item.iconInActive
                                }
                                width={20}
                                height={20}
                                alt={item.title}
                                className="h-5 w-5"
                            />
                        </div>

                        <span className="font-medium">
                            {item.title}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}