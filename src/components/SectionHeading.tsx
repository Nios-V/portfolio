type Props = {
  kicker: string;
  title: string;
};

export function SectionHeading({ kicker, title }: Props) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="mb-4 font-mono text-xs tracking-[0.2em] text-primary uppercase">{kicker}</p>
      <h2 className="font-display text-4xl leading-[0.95] font-semibold tracking-tight md:text-7xl">
        {title}
      </h2>
    </div>
  );
}
