type PageHeaderProps = {
  title: string;
  description?: string;
};

// One h1 style for every page. Before, each page had its own copy of the
// classes (some bold, some extrabold, some with lg:text-[2.75rem]).
// Now a change here updates all pages at once.
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mt-6 mb-6 lg:mt-10 lg:mb-8">
      <h1 className="text-h1 font-extrabold tracking-tight text-neutral-900 lg:text-display">
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-2xl text-body text-neutral-700">
          {description}
        </p>
      )}
    </div>
  );
}
