export function PageHeading() {
  return (
    <section className="mb-6 flex items-end justify-between gap-5 max-[480px]:items-start max-[480px]:flex-col max-[480px]:gap-[13px]">
      <div>
        <p className="mb-2 text-[10px] font-bold tracking-[0.1em] text-muted">INTERNSHIP HOURS</p>
        <h1 className="m-0 text-[clamp(28px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink">Overview</h1>
        <p className="mt-[9px] text-[13px] text-muted max-[480px]:max-w-[280px] max-[480px]:leading-[1.5]">
          Track your progress toward completing your OJT requirement.
        </p>
      </div>
      <span className="shrink-0 border border-line px-2.5 py-2 text-[9px] font-bold tracking-[0.08em] text-muted">
        PROTOTYPE · NO DATABASE
      </span>
    </section>
  )
}
