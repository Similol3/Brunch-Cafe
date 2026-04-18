import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { MapPin, Phone, Clock, DollarSign, Utensils, Heart } from "lucide-react";
import { Button } from "./ui/button";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="contact" className="py-24 px-6 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-5xl md:text-6xl text-amber-900 mb-4">
            Visit Us
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            We can't wait to serve you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="font-['Playfair_Display'] text-3xl text-amber-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <p className="font-['Inter'] font-medium text-gray-900 mb-1">
                      Address
                    </p>
                    <p className="font-['Inter'] text-gray-600">
                      364 St. George St
                      <br />
                      Moncton, NB, Canada
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <p className="font-['Inter'] font-medium text-gray-900 mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:+15068301113"
                      className="font-['Inter'] text-gray-600 hover:text-amber-700 transition-colors"
                    >
                      +1 506-830-1113
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <p className="font-['Inter'] font-medium text-gray-900 mb-1">
                      Hours
                    </p>
                    <p className="font-['Inter'] text-gray-600">Opens 8 AM daily</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-['Playfair_Display'] text-xl text-amber-900 mb-4">
                  Additional Info
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-amber-700" />
                    <p className="font-['Inter'] text-gray-600">
                      $20–30 per person
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Utensils className="w-5 h-5 text-amber-700" />
                    <p className="font-['Inter'] text-gray-600">
                      Dine-in, Takeaway, No-contact delivery
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-amber-700" />
                    <p className="font-['Inter'] text-gray-600">
                      LGBTQ+ friendly, Women-owned business
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() =>
                    window.open(
                      "https://maps.google.com/?q=364+St+George+St,+Moncton,+NB",
                      "_blank"
                    )
                  }
                  className="flex-1 bg-amber-700 hover:bg-amber-800 text-white py-6 rounded-full font-['Inter'] transition-all duration-300"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  Get Directions
                </Button>
                <Button
                  onClick={() => (window.location.href = "tel:+15068301113")}
                  className="flex-1 bg-amber-900 hover:bg-amber-950 text-white py-6 rounded-full font-['Inter'] transition-all duration-300"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl h-[600px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2748.8686745936286!2d-64.78016892347944!3d46.0942437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ca0b8f3e3e3e3e3%3A0x3e3e3e3e3e3e3e3e!2s364%20St%20George%20St%2C%20Moncton%2C%20NB!5e0!3m2!1sen!2sca!4v1234567890123!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Whynot BU Cafe Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
