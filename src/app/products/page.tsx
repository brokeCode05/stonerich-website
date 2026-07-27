import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import { productCategories } from '@/data/products';

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our Products"
        description="Browse our comprehensive selection of natural and engineered stone materials. From classic granite to modern sintered stone, find the perfect material for your project."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((product) => (
              <a
                key={product.id}
                href={product.href}
                className="group relative overflow-hidden rounded-md bg-gray-100 aspect-[4/3] block"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${product.image})`,
                    backgroundColor: '#f0f0f0',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h2 className="font-heading text-xl font-semibold text-white mb-1">
                    {product.name}
                  </h2>
                  <p className="text-sm text-gray-300 line-clamp-2 mb-3">
                    {product.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-deep-red group-hover:gap-2 transition-all">
                    View Details <ArrowRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-light-gray">
        <div className="container-main text-center">
          <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-8">
            Our team can help you select the perfect material for your project.
            Contact us for expert advice and a free quotation.
          </p>
          <Button href="/contact" variant="primary">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  );
}
