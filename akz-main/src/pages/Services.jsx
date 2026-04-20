import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";
import { Globe, Smartphone, Palette, Cloud, Plug, Lightbulb } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Modern, fast, and scalable web applications built with the latest technologies.",
    icon: Globe
  },
  {
    title: "App Development",
    desc: "High-performance, cross-platform mobile applications for iOS and Android.",
    icon: Smartphone
  },
  {
    title: "UI/UX Design",
    desc: "Intuitive, clean, and user-focused digital experiences that engage users.",
    icon: Palette
  },
  {
    title: "Cloud Solutions",
    desc: "Secure and scalable cloud infrastructure deployment and management.",
    icon: Cloud
  },
  {
    title: "API Development",
    desc: "Robust REST and GraphQL APIs to seamlessly power your digital ecosystem.",
    icon: Plug
  },
  {
    title: "IT Consulting",
    desc: "Expert technical advice to help your business make the right technology choices.",
    icon: Lightbulb
  },
];

export default function Services() {
  return (
    <PageWrapper>
      <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto min-h-screen">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
          >
          Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Comprehensive technical solutions designed to help your business grow and succeed in the digital world.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-6 bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600">
                <s.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}