import HeroSlider from "../components/HeroSlider";
import ServiceCard from "../components/ServiceCard";
import Tips from "../components/Tips";
import Experts from "../components/Experts";
import ExtraSection from "../components/ExtraSection";
import { useServices } from "../hooks/useServices";

export default function Home() {
  const { services, loading, error } = useServices();

  return (
    <div className="container mx-auto px-4 py-6">
      <HeroSlider />
      <section id="services" className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Popular Winter Care Services</h2>
        {loading && <div>Loading services...</div>}
        {error && <div className="text-error">{error}</div>}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.serviceId} s={s} />
          ))}
        </div>
      </section>

      <Tips />
      <Experts />
      <ExtraSection />
    </div>
  );
}