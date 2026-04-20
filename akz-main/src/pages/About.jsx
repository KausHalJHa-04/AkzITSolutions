import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";
import { Lightbulb, Handshake, Star, Rocket } from "lucide-react";

const coreValues = [
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We constantly explore new technologies and frameworks to deliver cutting-edge, future-proof solutions."
  },
  {
    icon: Handshake,
    title: "Collaboration",
    desc: "We work closely with our clients, treating their goals as our own to ensure their vision becomes reality."
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "We are committed to delivering high-quality, scalable, and secure software without cutting corners."
  }
];

export default function About() {
  return (
    <PageWrapper>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold tracking-wide mb-6 border border-blue-100 shadow-sm">
              Our Story
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight"
          >
            Empowering businesses through <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">technology.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            We bridge the gap between complex technical challenges and elegant, user-friendly digital solutions.
          </motion.p>
        </div>

        {/* Main Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white p-8 md:p-12 lg:p-16 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative overflow-hidden"
        >
          {/* Background Decorative Blob */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>

          <div className="w-full lg:w-1/2 space-y-6 relative z-10">
            <h2 className="text-3xl font-bold text-gray-900">Who We Are</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At <strong className="text-gray-900 font-bold">Akz IT Solutions</strong>, we are passionate about crafting extraordinary digital experiences. We believe that great software is built on a foundation of solid engineering, intuitive design, and deep understanding of our clients' needs.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you are a startup looking to launch your first product, an established business aiming to scale, or a student eager to gain real-world industry experience through our internship programs, we have the expertise and the drive to help you succeed.
            </p>
          </div>
          
          <div className="w-full lg:w-1/2 relative z-10">
            <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center border border-white relative group">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <Rocket className="w-24 h-24 md:w-32 md:h-32 text-blue-500 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500" />
            </div>
          </div>
        </motion.div>

        {/* Core Values Section */}
        <div className="mt-32">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors text-blue-600">
                  <value.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}