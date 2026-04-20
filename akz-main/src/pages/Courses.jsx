import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";
import { Rocket, Palette, Server, Sparkles, GraduationCap, Laptop, Trophy, ArrowRight } from "lucide-react";

const courses = [
  {
    title: "MERN Full-Stack Internship",
    desc: "A rigorous program building robust applications with MongoDB, Express, React, and Node.js. Includes real-world projects and direct mentorship.",
    icon: Rocket,
    badge: "Most Popular",
    duration: "3 Months",
    level: "Intermediate",
  },
  {
    title: "Frontend React Bootcamp",
    desc: "Master modern React, Tailwind CSS, and Framer Motion. Learn how to design and build stunning, responsive, and accessible user interfaces.",
    icon: Palette,
    duration: "8 Weeks",
    level: "Beginner Friendly",
  },
  {
    title: "Backend & API Development",
    desc: "Deep dive into server-side logic, database design, authentication, and REST/GraphQL APIs using Node.js, Express, and PostgreSQL.",
    icon: Server,
    duration: "10 Weeks",
    level: "Intermediate",
  },
  {
    title: "UI/UX Design Masterclass",
    desc: "Learn wireframing, prototyping, and user-centric design principles using Figma to create beautiful and highly usable digital products.",
    icon: Sparkles,
    duration: "6 Weeks",
    level: "Beginner Friendly",
  }
];

const benefits = [
  { icon: GraduationCap, title: "Expert Mentorship", desc: "Learn directly from industry professionals with years of real-world experience." },
  { icon: Laptop, title: "Hands-on Projects", desc: "Build a strong portfolio with practical, real-world projects that stand out to employers." },
  { icon: Trophy, title: "Career Support", desc: "Get personalized resume reviews, interview preparation, and job placement assistance." },
];

export default function Courses() {
  return (
    <PageWrapper>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
        
        {/* Header Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold tracking-wide mb-4 border border-blue-100 shadow-sm">
            Learn & Grow With Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6">
            Master the skills of <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              the future.
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Kickstart or accelerate your tech career with our industry-focused programs. We offer hands-on real-world projects designed to make you job-ready.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          {courses.map((course, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.1 }} 
              whileHover={{ y: -8 }}
              className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col h-full"
            >
              {course.badge && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-5 py-1.5 rounded-bl-2xl shadow-sm">
                  {course.badge}
                </div>
              )}
              <div className="mb-6 bg-blue-50/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-blue-100 text-blue-600">
                <course.icon className="w-8 h-8" />
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">{course.duration}</span>
                <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">{course.level}</span>
              </div>

              <h3 className="font-bold text-2xl text-gray-900 mb-3">{course.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                {course.desc}
              </p>
              <button className="mt-auto text-blue-600 font-bold hover:text-blue-700 flex items-center gap-2 transition-colors w-fit border-b-2 border-transparent hover:border-blue-600 pb-1">
                Enroll Now <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-16 bg-slate-900 rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-purple-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />
          <div className="relative z-10 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Learn With Akz IT?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We don't just teach code, we teach you how to build real products and succeed in the tech industry.</p>
          </div>
          <div className="relative z-10 grid md:grid-cols-3 gap-10">
            {benefits.map((benefit, i) => (
              <div key={i} className="text-center">
                <div className="mb-6 flex justify-center text-purple-400">
                  <benefit.icon className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}