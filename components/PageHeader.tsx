interface PageHeaderProps {
  heading: string;
  intro: string;
}

/** Title band at the top of the company pages. */
export default function PageHeader({ heading, intro }: PageHeaderProps) {
  return (
    <div className="border-b border-ink/5 bg-mist">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-32 sm:px-6 lg:px-8">
        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {intro}
        </p>
      </div>
    </div>
  );
}
