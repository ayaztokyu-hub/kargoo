import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* KarGoo */}
          <div>
            <h2 className="text-3xl font-bold text-green-500">
              KarGoo
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              KarGoo is an AI-powered marketplace that connects customers
              with trusted electricians, plumbers, painters, carpenters,
              cleaners and other skilled professionals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              <li className="hover:text-green-500 transition cursor-pointer">Home</li>
              <li className="hover:text-green-500 transition cursor-pointer">Services</li>
              <li className="hover:text-green-500 transition cursor-pointer">How It Works</li>
              <li className="hover:text-green-500 transition cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Popular Services
            </h3>

            <ul className="mt-5 space-y-3">
              <li>Electrician</li>
              <li>Plumber</li>
              <li>Painter</li>
              <li>Carpenter</li>
              <li>AC Technician</li>
              <li>Cleaner</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="mt-5 space-y-5">

              <div className="flex items-center gap-3">
                <MapPin className="text-green-500" size={20} />
                <span>Quetta, Balochistan, Pakistan</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-green-500" size={20} />
                <span>+92 300 0000000</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-green-500" size={20} />
                <span>support@kargoo.pk</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-16 border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 <span className="font-semibold text-green-500">KarGoo</span>. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}