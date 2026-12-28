import Image from "next/image";
import decibelMark from "@/assets/decibel.png";
import yCombinatorMark from "@/assets/y-combinator.svg";

export function BackedBy({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1">
        <span className="text-xs font-medium text-white">
          Backed by
        </span>
        <span className="flex items-center gap-1.5">
          <Image
            src={decibelMark}
            alt="Decibel"
            width={256}
            height={256}
            className="size-4 shrink-0"
          />
          <Image
            src={yCombinatorMark}
            alt="Y Combinator"
            width={256}
            height={256}
            className="size-4 shrink-0 rounded-[3px]"
          />
        </span>
      </div>
    </div>
  );
}
