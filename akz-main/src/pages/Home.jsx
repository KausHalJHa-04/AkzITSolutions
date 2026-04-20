import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import { Rocket, Star, Circle, Zap, ShieldCheck, Lightbulb, Layers, Code, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <PageWrapper>
      {/* Increased padding-top (pt-32) to prevent the fixed navbar from overlapping the content */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] right-[-10%] w-[30rem] h-[30rem] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
          />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text Content */}
          <div className="text-center lg:text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold tracking-wide mb-6 border border-blue-100 shadow-sm">
                <Rocket className="w-4 h-4" /> Welcome to Akz IT Solutions
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight"
            >
              We build digital <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                experiences that scale.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0"
            >
              From powerful web applications to cutting-edge mobile apps, we help startups, businesses, and students turn their ideas into reality with modern technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center"
              >
                Start a Project
              </Link>
              <Link
                to="/services"
                className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-medium transition-all shadow-sm hover:shadow-md transform hover:-translate-y-1 text-center flex items-center justify-center gap-2"
              >
                Explore Services <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Right Side: Visual Content */}
          <div className="relative w-full max-w-lg mx-auto lg:mt-0 mt-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
              className="relative z-10 bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/50 overflow-hidden group"
            >
              {/* Decorative top gradient line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Decorative background glow */}
              <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-700 group-hover:-translate-y-5 group-hover:-translate-x-5"></div>

              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="space-y-1">
                  <p className="text-xs font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 uppercase">Our Approach</p>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">Tailored Solutions</h3>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl flex items-center justify-center text-purple-600 shadow-inner border border-purple-100/50 transform rotate-3 group-hover:rotate-12 transition-transform duration-500 shrink-0">
                  <Layers className="w-7 h-7" />
                </div>
              </div>
              
              <div className="space-y-8 relative z-10">
                <p className="text-gray-600 text-base leading-relaxed font-medium">
                  We build custom software according to your exact business needs, utilizing <span className="text-gray-900 font-bold px-1.5 py-0.5 bg-blue-50 rounded-md">any technology stack</span> you prefer. You dream it, we build it.
                </p>
                <div className="grid grid-cols-2 gap-5">
                  <div className="h-32 bg-gradient-to-br from-gray-50 to-gray-50/50 rounded-2xl border border-gray-200/60 flex flex-col items-center justify-center p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-200 hover:from-blue-50/50 hover:to-white group/box relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/50 to-transparent opacity-0 group-hover/box:opacity-100 transition-opacity duration-300"></div>
                     <Code className="w-9 h-9 mb-3 text-blue-500 group-hover/box:scale-110 transition-transform duration-300 relative z-10" />
                     <span className="text-sm font-bold text-gray-700 text-center relative z-10">Custom Built</span>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-gray-50 to-gray-50/50 rounded-2xl border border-gray-200/60 flex flex-col items-center justify-center p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-purple-200 hover:from-purple-50/50 hover:to-white group/box relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/50 to-transparent opacity-0 group-hover/box:opacity-100 transition-opacity duration-300"></div>
                     <Layers className="w-9 h-9 mb-3 text-purple-500 group-hover/box:scale-110 transition-transform duration-300 relative z-10" />
                     <span className="text-sm font-bold text-gray-700 text-center relative z-10">Flexible Stack</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Decorative Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-white py-3 px-5 rounded-2xl shadow-xl border border-gray-100 z-20 hidden md:flex items-center gap-2"
            >
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> <span className="text-sm font-bold text-gray-900">5.0 Rating</span>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-slate-900 text-white py-3 px-5 rounded-2xl shadow-xl z-20 hidden md:flex items-center gap-2"
            >
              <Circle className="w-3 h-3 text-green-400 fill-green-400" /> <span className="text-sm font-bold">Available for Work</span>
            </motion.div>
          </div>

        </div>
      </section>

      {/* --- NEW CONTENT: Stats Section --- */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h4 className="text-4xl md:text-5xl font-extrabold text-blue-600">50+</h4>
              <p className="mt-2 text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wide">Projects Delivered</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h4 className="text-4xl md:text-5xl font-extrabold text-purple-600">99%</h4>
              <p className="mt-2 text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wide">Client Satisfaction</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <h4 className="text-4xl md:text-5xl font-extrabold text-blue-600">24/7</h4>
              <p className="mt-2 text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wide">Support Available</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <h4 className="text-4xl md:text-5xl font-extrabold text-purple-600">10+</h4>
              <p className="mt-2 text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wide">Expert Developers</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- NEW CONTENT: Why Choose Us Section --- */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Why Choose Akz IT?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              We combine technical excellence with industry best practices to deliver high-quality, scalable solutions tailored to your needs.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all">
              <div className="mb-6 bg-blue-100/50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Our applications are optimized for speed and performance, ensuring an incredible user experience across all devices.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all">
              <div className="mb-6 bg-blue-100/50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Scalable</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Built with robust architecture, our solutions are designed to grow with your business while maintaining top-tier security.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all">
              <div className="mb-6 bg-blue-100/50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600">
                <Lightbulb className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Tech Stack</h3>
              <p className="text-gray-600 text-sm leading-relaxed">We utilize the latest frameworks like React, Node.js, and Tailwind CSS to build cutting-edge digital products.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- NEW CONTENT: Testimonials Section --- */}
      <section className="py-24 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              What Our Clients Say
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Don't just take our word for it. Here's what some of our amazing partners and students have to say about working with us.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">"Akz IT Solutions completely transformed our online presence. Their team is highly skilled, responsive, and delivered beyond our expectations."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">JD</div>
                <div>
                  <h4 className="font-bold text-gray-900">John Doe</h4>
                  <p className="text-sm text-gray-500">CEO, TechNova</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">"The internship program was fantastic. I learned modern MERN stack development and landed a job right after. Highly recommend their courses!"</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold text-lg">SA</div>
                <div>
                  <h4 className="font-bold text-gray-900">Sarah Ahmed</h4>
                  <p className="text-sm text-gray-500">Software Engineer</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">"Reliable, fast, and secure. They built our e-commerce platform from scratch and it handles thousands of users flawlessly during peak hours."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-lg">MR</div>
                <div>
                  <h4 className="font-bold text-gray-900">Mike Ross</h4>
                  <p className="text-sm text-gray-500">Founder, ShopEase</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}