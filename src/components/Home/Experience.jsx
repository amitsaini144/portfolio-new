import React from "react";
import SectionHeading from "../SectionHeading";

const jobs = [
  {
    role: "Full-Stack Developer",
    company: "Innover Labs · Pune, India",
    period: "Mar 2025 — Present",
    highlights: [
      "Built an AI-powered bank reconciliation engine (Python/FastAPI) that uses Claude (LLM) to parse cheque and bank statement PDFs and payment emails into structured data, feeding automated matching against SAP ERP invoices via Celery background workers.",
      "Designed the LLM extraction layer: prompts and output schemas to turn unstructured financial documents into validated JSON (amounts, dates, references, payer details) for downstream matching.",
      "Built a SWIFT MT940 parser for structured bank feeds alongside the LLM pipeline, so the engine handles both structured and unstructured inputs.",
      "Led a 5-service invoice reconciliation module (orchestration, matching, allocation, validation, audit) handling split payments and partial allocations for enterprise clients.",
    ],
    stack: ["Python", "FastAPI", "Celery", "PostgreSQL", "DynamoDB", "SAP ERP", "Claude API"],
  },
  {
    role: "Full-Stack Developer (MERN)",
    company: "Napworks · Punjab, India",
    period: "Nov 2024 — Jan 2025",
    highlights: [
      "Built two React/Redux admin dashboards giving the ops team self-serve access to user and analytics data, replacing manual reporting that previously required engineering time.",
      "Designed MongoDB schemas and aggregation pipelines, fixing analytics queries that timed out on large datasets.",
    ],
    stack: ["React.js", "Redux Toolkit", "MongoDB", "REST APIs"],
  },
];

const Experience = () => {
  return (
    <div className="border-t border-seam px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-screen-xl mx-auto">
        <SectionHeading
          label="Experience"
          title="Where I work"
          sub="Features owned end to end, from schema to shipped UI."
        />

        <div className="space-y-6">
          {jobs.map((job) => (
            <div key={`${job.role}-${job.period}`} className="bg-panel border border-seam rounded-md p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-1">
                <h3 className="text-2xl font-semibold text-bone">{job.role}</h3>
                <p className="font-mono text-xs md:text-sm text-copper tracking-widest uppercase">
                  {job.period}
                </p>
              </div>
              <p className="text-ash mb-6">{job.company}</p>

              <div className="border-t border-seam pt-6">
                <ul className="space-y-3">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-ash leading-relaxed">
                      <span className="text-copper mt-2 w-1.5 h-1.5 rounded-[1px] bg-copper shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-7">
                  {job.stack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs text-bone/80 border border-seam bg-ink px-2 py-1 rounded-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
