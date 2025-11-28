import ServiceCard from "../components/ServiceCard";

export default function Services() {
  return (
    <>
      <div className="relative overflow-hidden bg-[url('public/home-background.jpg')] object-cover h-50">
        <div className="absolute inset-0 bg-linear-to-b from-gray-900 to-accent/15 flex justify-center items-center">
          <h1 className="text-3xl font-bold tracking-tight text-background mb-2"><span className="text-accent">Our</span> Services</h1>
        </div>
      </div>

      <section className="py-15 bg-background">
        <ServiceCard />
      </section>
    </>
  );
}
