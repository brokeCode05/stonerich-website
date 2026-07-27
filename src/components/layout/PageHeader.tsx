interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumb?: { label: string; href: string }[];
}

export default function PageHeader({ title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 bg-dark-charcoal overflow-hidden">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />
      <div className="container-main relative z-10">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4" aria-label="Breadcrumb">
            {breadcrumb.map((item, index) => (
              <span key={item.href} className="flex items-center gap-2">
                {index > 0 && <span className="text-gray-600">/</span>}
                {index === breadcrumb.length - 1 ? (
                  <span className="text-white">{item.label}</span>
                ) : (
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          {title}
        </h1>
        {description && (
          <p className="text-gray-300 text-lg mt-3 max-w-xl">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
