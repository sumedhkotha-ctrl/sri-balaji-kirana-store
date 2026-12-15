import React from "react";

export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-56 rounded-lg bg-[#e4dcc8]/60" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 rounded-2xl border border-[#e4dcc8] bg-white p-5"
          >
            <div className="h-4 w-24 rounded bg-[#e4dcc8]/50 mb-3" />
            <div className="h-7 w-16 rounded bg-[#e4dcc8]/70" />
          </div>
        ))}
      </div>
      <div className="h-72 rounded-2xl border border-[#e4dcc8] bg-white p-6" />
    </div>
  );
}
