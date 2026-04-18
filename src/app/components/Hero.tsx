import { motion } from "motion/react";
import { Coffee, MapPin, Phone } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1739126164851-79dc03194926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBicnVuY2glMjBjYWZlJTIwY29mZmVlJTIwcGFuY2FrZXN8ZW58MXx8fHwxNzc2MjkxNzY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Whynot BU Cafe brunch"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Coffee className="w-16 h-16 mx-auto mb-6 text-amber-200" />
          <h1 className="font-['Playfair_Display'] text-6xl md:text-7xl lg:text-8xl text-white mb-4 tracking-tight">
            Whynot BU Cafe
          </h1>
          <p className="font-['Inter'] text-xl md:text-2xl text-amber-100 mb-8 font-light tracking-wide">
            Cozy Brunch. Bold Flavours. Aesthetic Vibes.
          </p>
          <p className="font-['Inter'] text-base md:text-lg text-white/90 mb-12 max-w-2xl mx-auto">
            A highly rated brunch restaurant in the heart of Moncton, known for
            cozy atmosphere, aesthetic interior, and delicious comfort brunch
            dishes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              onClick={() => scrollToSection("menu")}
              className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-6 rounded-full text-lg font-['Inter'] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Menu
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-white hover:bg-amber-50 text-amber-900 px-8 py-6 rounded-full text-lg font-['Inter'] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Reserve Table
            </Button>
            <Button
              onClick={() =>
                window.open(
                  "https://maps.google.com/?q=364+St+George+St,+Moncton,+NB",
                  "_blank"
                )
              }
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-900 px-8 py-6 rounded-full text-lg font-['Inter'] transition-all duration-300"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Get Directions
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-white/80 font-['Inter']">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>364 St. George St, Moncton, NB</span>
            </div>
            <div className="hidden sm:block text-white/40">•</div>
            <a
              href="tel:+15068301113"
              className="flex items-center gap-2 hover:text-amber-200 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>+1 506-830-1113</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-2 bg-white/70 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
