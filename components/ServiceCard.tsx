import { Star } from "lucide-react";

type ServiceCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  price: string;
  rating: string;
};

export default function ServiceCard({
  icon,
  title,
  description,
  price,
  rating,
}: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      
      <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-green-600">
        {icon}
      </div>

      <h3 className="text-2xl font-bold mt-5 text-gray-900">
        {title}
      </h3>

      <p className="text-gray-600 mt-3">
        {description}
      </p>

      <div className="flex items-center gap-2 mt-5">
        <Star className="text-yellow-500 fill-yellow-500" size={18} />
        <span className="font-semibold">{rating}</span>
      </div>

      <p className="mt-4 text-green-600 font-bold">
        Starting from {price}
      </p>

      <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition">
        Book Now
      </button>

    </div>
  );
}