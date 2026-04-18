import { Coffee, Heart, Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-amber-400" />
              <span className="font-['Playfair_Display'] text-3xl">
                Whynot BU Cafe
              </span>
            </div>
            <p className="font-['Inter'] text-amber-200 mb-4 leading-relaxed">
              Cozy Brunch. Bold Flavours. Aesthetic Vibes.
            </p>
            <p className="font-['Inter'] text-amber-300 text-sm leading-relaxed">
              A highly rated brunch restaurant in the heart of Moncton, known
              for cozy atmosphere, aesthetic interior, and delicious comfort
              brunch dishes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-['Playfair_Display'] text-xl mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 font-['Inter']">
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById("about")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-amber-200 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById("menu")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-amber-200 hover:text-white transition-colors"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-amber-200 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-['Playfair_Display'] text-xl mb-4">Contact</h3>
            <ul className="space-y-3 font-['Inter'] text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-amber-200">
                  364 St. George St
                  <br />
                  Moncton, NB, Canada
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-amber-400" />
                <a
                  href="tel:+15068301113"
                  className="text-amber-200 hover:text-white transition-colors"
                >
                  +1 506-830-1113
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-amber-400" />
                <span className="text-amber-200">info@whynotbu.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-amber-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['Inter'] text-amber-300 text-sm flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> in
            Moncton, NB
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-amber-900 hover:bg-amber-800 p-3 rounded-full transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="bg-amber-900 hover:bg-amber-800 p-3 rounded-full transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          <p className="font-['Inter'] text-amber-400 text-sm">
            © 2026 Whynot BU Cafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
