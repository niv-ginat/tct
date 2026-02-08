import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export default function SectionWrapper({
  id,
  children,
  className,
  noPadding,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        !noPadding && "py-20 sm:py-28 px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
