import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import ServicesOverview from '@/components/home/ServicesOverview';
import StoneCategories from '@/components/home/StoneCategories';
import Process from '@/components/home/Process';
import FAQAccordion from '@/components/home/FAQAccordion';
import CTABanner from '@/components/home/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <WhyChooseUs />
      <ServicesOverview />
      <StoneCategories />
      <Process />
      <FAQAccordion />
      <CTABanner />
    </>
  );
}
