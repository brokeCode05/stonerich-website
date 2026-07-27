import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CheckCircle, Ruler, MapPin, Package } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import { productCategories } from '@/data/products';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = productCategories.find((p) => p.id === params.slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: `${product.name} — Stonerich Granite & Construction Supply`,
    description: product.description,
    openGraph: {
      title: `${product.name} — Stonerich`,
      description: product.description,
    },
  };
}

export function generateStaticParams() {
  return productCategories.map((product) => ({
    slug: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = productCategories.find((p) => p.id === params.slug);
  if (!product) notFound();

  return (
    <>
      <PageHeader
        title={product.name}
        description={product.description}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: product.name, href: `/products/${product.id}` },
        ]}
      />

      {/* Product Content */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Gallery — takes 3/5 */}
            <div className="lg:col-span-3">
              <div className="rounded-md bg-gray-100 aspect-[4/3] mb-4 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${product.image})`,
                    backgroundColor: '#f0f0f0',
                  }}
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="rounded-md bg-gray-100 aspect-square overflow-hidden"
                  >
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${product.image})`,
                        backgroundColor: '#f0f0f0',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Details — takes 2/5 */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Specs */}
              <div className="space-y-4 mb-8">
                {/* Availability */}
                <div className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-deep-red flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-gray-900">Availability</span>
                    <p className="text-sm text-gray-500">{product.availability}</p>
                  </div>
                </div>

                {/* Thickness */}
                <div className="flex items-center gap-3">
                  <Ruler size={18} className="text-deep-red flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-gray-900">Thickness</span>
                    <p className="text-sm text-gray-500">{product.thickness}</p>
                  </div>
                </div>

                {/* Origin */}
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-deep-red flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-gray-900">Origin</span>
                    <p className="text-sm text-gray-500">{product.origin}</p>
                  </div>
                </div>
              </div>

              {/* Applications */}
              {product.applications && (
                <div className="mb-8">
                  <h3 className="font-heading text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Package size={18} className="text-deep-red" />
                    Applications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-md"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Finishes */}
              {product.finishes && (
                <div className="mb-8">
                  <h3 className="font-heading text-lg font-semibold text-gray-900 mb-3">
                    Available Finishes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.finishes.map((finish) => (
                      <span
                        key={finish}
                        className="px-3 py-1.5 text-sm border border-gray-200 text-gray-700 rounded-md"
                      >
                        {finish}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-4">
                  Prices vary based on size, finish, and quantity. Contact us for a
                  detailed quotation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button href="/request-a-quote" size="md">
                    Request a Quote
                  </Button>
                  <Button href="/contact" variant="secondary" size="md">
                    Inquire Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
