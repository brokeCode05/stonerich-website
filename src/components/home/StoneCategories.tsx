import { productCategories } from '@/data/products';

export default function StoneCategories() {
  const categories = productCategories;

  return (
    <section className="section-padding bg-dark-charcoal">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-3">
            Product Range
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Explore Our Stone Categories
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            From classic granite to modern sintered stone, discover our complete
            range of natural and engineered materials.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map((category, index) => (
            <a
              key={category.id}
              href={category.href}
              className={`group relative overflow-hidden rounded-md aspect-square block ${
                index === 0 ? 'row-span-2 col-span-2 sm:row-span-2 sm:col-span-2' : ''
              } ${index >= 6 ? 'hidden sm:block' : ''}`}
            >
              {/* Image placeholder */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${category.image})`,
                  backgroundColor: '#2D2D2D',
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-white">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-400 mt-1 line-clamp-1">
                  {category.description.split('.')[0]}.
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
