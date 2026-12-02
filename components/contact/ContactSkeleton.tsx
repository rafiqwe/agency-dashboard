import type { CSSProperties } from "react";

const Skeleton = ({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) => (
  <div
    style={style}
    className={`animate-pulse rounded-md bg-[#EAEAEA] ${className}`}
  />
);

export default function ContactSkeleton() {
  return (
    <div className="w-full max-w-7xl pb-12 mx-auto">
      {/* Page Header */}
      <div className="space-y-2">
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4"
          >
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-16 mt-4" />
          </div>
        ))}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <Skeleton className="h-10 w-full lg:max-w-sm rounded-xl" />

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex gap-1.5">
            {[12, 24, 20].map((width, index) => (
              <Skeleton
                key={index}
                className="h-8 rounded-full"
                style={{ width: `${width * 4}px` }}
              />
            ))}
          </div>
          <Skeleton className="h-8 w-28 rounded-xl" />
        </div>
      </div>

      {/* Mobile Skeleton Cards */}
      <div className="md:hidden mt-4 space-y-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-[#EBEBEB] bg-white p-4 space-y-3"
          >
            <div className="flex justify-between gap-3">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-44 max-w-full" />
              </div>
              <Skeleton className="h-4 w-20" />
            </div>

            <div className="grid grid-cols-2 gap-3 bg-[#FAFAFA] rounded-lg p-3 border border-[#F0F0F0]">
              <div className="space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-4 w-20" />
              </div>
              <div className="col-span-2 space-y-2">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>

            <div className="flex gap-2">
              <Skeleton className="h-6 w-24 rounded-md" />
              <Skeleton className="h-6 w-20 rounded-md" />
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-[#F3F4F6]">
              <Skeleton className="h-3 w-40 max-w-[70%]" />
              <Skeleton className="h-4 w-12" />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table Skeleton */}
      <div className="hidden md:block mt-4 w-full overflow-hidden rounded-xl border border-[#F0F0F0] bg-white">
        {/* Table Header */}
        <div className="grid grid-cols-[0.9fr_1.2fr_1.2fr_1fr_0.8fr_1.2fr_1.5fr_0.6fr] gap-4 bg-[#FAFAFA] border-b border-[#F0F0F0] px-5 py-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <Skeleton key={item} className="h-4 w-full max-w-20" />
          ))}
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-[#F3F4F6]">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="grid grid-cols-[0.9fr_1.2fr_1.2fr_1fr_0.8fr_1.2fr_1.5fr_0.6fr] gap-4 items-center px-5 py-5"
            >
              {/* Status */}
              <Skeleton className="h-4 w-20" />

              {/* Name & Email */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
              </div>

              {/* Company */}
              <Skeleton className="h-4 w-24" />

              {/* Phone */}
              <Skeleton className="h-4 w-24" />

              {/* Budget */}
              <Skeleton className="h-4 w-16" />

              {/* Services */}
              <div className="flex gap-1.5">
                <Skeleton className="h-5 w-14 rounded-md" />
                <Skeleton className="h-5 w-12 rounded-md" />
              </div>

              {/* Project Details */}
              <Skeleton className="h-4 w-full max-w-36" />

              {/* Action */}
              <Skeleton className="h-7 w-14 rounded-lg ml-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
