import { productCategories } from '@/data/products';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function FeaturedProducts() {
  const featured = productCategories.slice(0, 6);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-3">
              Our Products
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">
              Premium Stone Selection
            </h2>
          </div>
          <Button href="/products" variant="secondary" size="sm">
            View All Products <ArrowRight size={16} />
          </Button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <a
              key={product.id}
              href={product.href}
              className="group relative overflow-hidden rounded-md bg-gray-100 aspect-[4/3] block"
            >
              {/* Image placeholder */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${product.image})`,
                  backgroundColor: '#f0f0f0',
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-xl font-semibold text-white mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-300 line-clamp-1">
                  {product.description.split('.')[0]}.
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
