import ServiceCard from "./ServiceCard";
import {
  Zap,
  Wrench,
  Paintbrush,
  Hammer,
  Wind,
  BrushCleaning,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Electrician",
      description: "Professional electrical installation and repair services.",
      price: "Rs. 800",
      rating: "4.9",
      icon: <Zap size={28} />,
    },
    {
      title: "Plumber",
      description: "Quick plumbing solutions for homes and offices.",
      price: "Rs. 700",
      rating: "4.8",
      icon: <Wrench size={28} />,
    },
    {
      title: "Painter",
      description: "Interior and exterior painting by skilled painters.",
      price: "Rs. 1500",
      rating: "4.7",
      icon: <Paintbrush size={28} />,
    },
    {
      title: "Carpenter",
      description: "Furniture repair and custom woodwork.",
      price: "Rs. 1200",
      rating: "4.9",
      icon: <Hammer size={28} />,
    },
    {
      title: "AC Technician",
      description: "AC installation, maintenance and repair.",
      price: "Rs. 1000",
      rating: "4.8",
      icon: <Wind size={28} />,
    },
    {
      title: "Cleaner",
      description: "Professional cleaning services for homes.",
      price: "Rs. 600",
      rating: "4.9",
      icon: <BrushCleaning size={28} />,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Popular Services
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Choose from our most requested home services.
          </p>
        </div>

        <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              price={service.price}
              rating={service.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}