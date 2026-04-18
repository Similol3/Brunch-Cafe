import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Hidden gem on George St, cozy and beautifully aesthetic.",
    author: "Sarah M.",
    rating: 5,
  },
  {
    text: "Food was outstanding and perfect for brunch lovers.",
    author: "Michael T.",
    rating: 5,
  },
  {
    text: "Very filling portions, cozy vibe, great café experience.",
    author: "Emma L.",
    rating: 5,
  },
];

export function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-5xl md:text-6xl text-amber-900 mb-4">
            What Our Guests Say
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Read reviews from our happy customers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <Quote className="w-10 h-10 text-amber-200 mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
              <p className="font-['Inter'] text-gray-700 text-lg leading-relaxed mb-6">
                "{review.text}"
              </p>
              <p className="font-['Inter'] text-amber-900 font-medium">
                — {review.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
