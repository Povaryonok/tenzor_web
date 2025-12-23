import Link from "next/link";
import { Card } from "@/components/common/Card";

export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  result: string;
};

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link href={`/case-studies/${caseStudy.slug}`}>
      <Card className="h-full cursor-pointer hover:border-primary">
        <p className="text-xs uppercase text-slate-400">
          {caseStudy.industry}
        </p>
        <h3 className="mt-1 text-base font-semibold">{caseStudy.title}</h3>
        <p className="mt-2 text-sm text-slate-300 line-clamp-3">
          {caseStudy.summary}
        </p>
        <p className="mt-3 text-xs text-emerald-400">{caseStudy.result}</p>
      </Card>
    </Link>
  );
}
