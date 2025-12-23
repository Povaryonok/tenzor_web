import type { ReactNode } from "react";

export default function CaseStudiesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-8">
      {children}
    </div>
  );
}
