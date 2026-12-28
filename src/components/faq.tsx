import { Plus } from "lucide-react";

const QUESTIONS = [
  {
    question: "What is a digital twin?",
    answer:
      "A living model of one person’s physiology and behavior. It learns from the data they choose to share and forecasts what comes next.",
  },
  {
    question: "Who is Mantis for?",
    answer:
      "Hospitals, research institutions, and athletic organizations. We’re starting in healthcare, where predicting for one person matters most.",
  },
  {
    question: "Do you sell my data?",
    answer:
      "No, we don’t sell data. Companies ask for access to predictions from your twin instead, and that access is limited and can be revoked.",
  },
];

// The shared name makes the browser close one answer when another opens.
export function Faq({ className }: { className?: string }) {
  return (
    <section aria-labelledby="faq-title" className={className}>
      <h2 id="faq-title" className="sr-only">
        Frequently asked questions
      </h2>
      {QUESTIONS.map(({ question, answer }) => (
        <details
          key={question}
          name="faq"
          className="group border-b border-white/15 transition-colors has-[summary:focus-visible]:border-[#f0fe73] has-[summary:hover]:border-[#f0fe73] first-of-type:-mt-4"
        >
          <summary className="group/question flex cursor-pointer list-none items-center justify-between gap-6 rounded-[4px] py-4 text-lg transition-colors outline-none hover:text-[#f0fe73] focus-visible:text-[#f0fe73] focus-visible:ring-2 focus-visible:ring-[#f0fe73] [&::-webkit-details-marker]:hidden">
            {question}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-white/70 transition group-open:rotate-45 group-hover/question:text-current group-focus-visible/question:text-current motion-reduce:transition-none"
            />
          </summary>
          <p className="max-w-md pb-5 text-[15px] leading-relaxed text-white/70">
            {answer}
          </p>
        </details>
      ))}
    </section>
  );
}
