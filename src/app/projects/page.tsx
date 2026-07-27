import { Home, Building2, Hotel, Factory, MapPin, Construction } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { projectCategories } from '@/data/projects';

const categoryIcons: Record<string, typeof Home> = {
  Home,
  Building2,
  Hotel,
  Factory,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Our Projects"
        description="Explore our portfolio of completed stone projects. Filter by project type to see our work across residential, commercial, hospitality, and industrial sectors."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
        ]}
      />

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-gray-600 leading-relaxed">
              We are proud of the projects we&apos;ve been trusted to deliver. Our portfolio
              showcases the quality and craftsmanship we bring to every job —
              from residential renovations to large commercial developments.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-md">
              <Construction size={16} className="text-amber-500 flex-shrink-0" />
              <span className="text-xs text-amber-700">
                Project content and images coming soon — we are documenting our completed work.
              </span>
            </div>
          </div>

          {/* Category Navigation */}
          <nav className="flex flex-wrap justify-center gap-3 mb-12" aria-label="Project categories">
            {projectCategories.map((cat) => {
              const IconComponent = categoryIcons[cat.icon] || Building2;
              return (
                <a
                  key={cat.id}
                  href={`#category-${cat.id}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-gray-700 bg-white rounded-md border border-gray-200 hover:border-deep-red/30 hover:text-deep-red transition-all shadow-sm"
                >
                  <IconComponent size={16} />
                  {cat.name}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Project Categories */}
      {projectCategories.map((cat, catIndex) => {
        const IconComponent = categoryIcons[cat.icon] || Building2;
        return (
          <section
            key={cat.id}
            id={`category-${cat.id}`}
            className={`section-padding ${catIndex % 2 === 0 ? 'bg-white' : 'bg-light-gray'}`}
          >
            <div className="container-main">
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center flex-shrink-0">
                  <IconComponent size={22} className="text-deep-red" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-gray-900">
                    {cat.name} Projects
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">{cat.description}</p>
                </div>
              </div>

              {/* Project Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.projects.map((project) => (
                  <div
                    key={project.id}
                    className="group rounded-md overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all"
                  >
                    {/* Image */}
                    <div className="aspect-[16/10] bg-gray-100 overflow-hidden relative">
                      <div
                        className="w-full h-full bg-cover bg-center opacity-40"
                        style={{
                          backgroundColor: '#e8e4dc',
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b8b0a0' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")`,
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <Construction size={36} className="text-gray-300 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Content Required
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <MapPin size={12} />
                        <span>{project.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <Section variant="dark">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            We&apos;d love to add your project to our portfolio. Contact us to discuss
            your stone supply, fabrication, or installation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/request-a-quote" variant="primary">
              Start Your Project
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
