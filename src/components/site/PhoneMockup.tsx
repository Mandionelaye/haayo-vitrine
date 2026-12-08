import { cn } from "@/lib/utils";

export function PhoneMockup({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative rounded-[2.6rem] bg-navy p-2.5 shadow-[0_30px_60px_-20px_color-mix(in_srgb,var(--navy)_55%,transparent)] ring-1 ring-navy/20", className)}>
      <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-navy" />
      <img
        src={src}
        alt={alt}
        width={591}
        height={1280}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="block aspect-[591/1280] w-full rounded-[2.1rem] object-cover"
      />
    </div>
  );
}
