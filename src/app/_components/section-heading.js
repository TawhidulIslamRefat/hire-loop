export default function SectionHeading({ id, eyebrow, title }) {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
        <p className="font-eyebrow text-sm uppercase leading-[1.2] text-white/80 sm:text-base lg:text-[20px]">
          {eyebrow}
        </p>
        <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
      </div>
      <h2
        id={id}
        className="max-w-[488px] text-balance text-center font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.96px] text-white sm:text-[40px] lg:text-[48px]"
      >
        {title}
      </h2>
    </div>
  );
}
