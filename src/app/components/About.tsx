import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Heart, Users, Coffee } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="about"
      className="py-24 px-6 bg-gradient-to-b from-amber-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1708461646032-5743c250ac77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yJTIwd2FybXxlbnwxfHx8fDE3NzYxOTM4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Whynot BU Cafe Interior"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-amber-700 text-white rounded-2xl p-6 shadow-xl">
              <p className="font-['Playfair_Display'] text-4xl">4.7★</p>
              <p className="font-['Inter'] text-sm mt-1">Highly Rated</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-['Playfair_Display'] text-5xl md:text-6xl text-amber-900 mb-6">
              Welcome to Whynot BU Cafe
            </h2>
            <p className="font-['Inter'] text-lg text-gray-700 leading-relaxed mb-6">
              Nestled in the heart of Moncton, Whynot BU Cafe is more than just
              a brunch spot — it's a cozy sanctuary where bold flavours meet
              aesthetic vibes. Our small, warm, and intimate space has become a
              favourite for locals and visitors seeking fresh coffee, creative
              sandwiches, and relaxing brunch experiences.
            </p>
            <p className="font-['Inter'] text-lg text-gray-700 leading-relaxed mb-8">
              We pride ourselves on our Instagram-worthy interior, friendly
              service, and delicious comfort dishes made with love. Whether
              you're catching up with friends or enjoying a quiet morning, our
              café offers a unique vibe that feels both trendy and welcoming.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-8 h-8 text-amber-700" />
                </div>
                <p className="font-['Inter'] text-sm text-gray-700">
                  Made with Love
                </p>
              </div>
              <div className="text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-amber-700" />
                </div>
                <p className="font-['Inter'] text-sm text-gray-700">
                  Friendly Service
                </p>
              </div>
              <div className="text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Coffee className="w-8 h-8 text-amber-700" />
                </div>
                <p className="font-['Inter'] text-sm text-gray-700">
                  Fresh Coffee
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
