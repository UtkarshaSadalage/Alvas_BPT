"use client";
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Building2, Users, Award } from 'lucide-react';

const staticPlacements = [
  { id: '1', company_name: 'Apollo Hospitals', company_logo: 'https://companieslogo.com/img/orig/APOLLOHOSP.NS-070d6560.png?t=1633512966', year: 2023 },
  { id: '2', company_name: 'Fortis Healthcare', company_logo: 'https://companieslogo.com/img/orig/FORTIS.NS-14e3651d.png?t=1633512966', year: 2023 },
  { id: '3', company_name: 'Manipal Hospitals', company_logo: 'https://www.manipalhospitals.com/images/manipal-logo.png', year: 2023 },
  { id: '4', company_name: 'Max Healthcare', company_logo: 'https://companieslogo.com/img/orig/MAXHEALTH.NS-2856f671.png?t=1633512966', year: 2023 }
];

const staticTestimonials = [
  {
    id: '1',
    name: 'Dr. Arun Varma',
    role: 'Alumni - Working at Apollo Hospitals',
    message: "Alva's provided me with the perfect foundation for my career in clinical physiotherapy. The hands-on training was invaluable.",
    image_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Dr. Priya Sharma',
    role: 'Alumni - Working at Fortis Healthcare',
    message: "The placement cell at Alva's is very proactive and helped me land my dream job at Fortis right after graduation.",
    image_url: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Dr. Michael D\'Souza',
    role: 'Alumni - Sports Physiotherapy specialist',
    message: "Specializing in sports physio at Alva's opened doors to international opportunities that I never thought possible.",
    image_url: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export default function Placements() {
  const [placements, setPlacements] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    // Simulating data fetch
    setPlacements(staticPlacements);
    setTestimonials(staticTestimonials);
  }, []);

  return (
    <div className="min-h-screen pt-20">
      <HeroSection />
      <StatsSection />
      <RecruitersSection placements={placements} />
      <AlumniSection testimonials={testimonials} />
      <PlacementProcess />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative py-32 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6"
          >
            Career Success
          </motion.span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Placements</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Our students secure positions at leading healthcare institutions across India and
            internationally, building successful careers in physiotherapy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    { icon: TrendingUp, value: '98%', label: 'Placement Rate', color: 'from-blue-500 to-cyan-500' },
    { icon: Building2, value: '150+', label: 'Recruiting Partners', color: 'from-purple-500 to-pink-500' },
    { icon: Users, value: '500+', label: 'Students Placed Annually', color: 'from-green-500 to-teal-500' },
    { icon: Award, value: '₹4.5L', label: 'Average Package', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Our Track Record
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Placement <span className="text-[#2E86C1]">Statistics</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-gradient-to-br from-[#F4F6F7] to-white p-8 rounded-2xl shadow-lg text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center mx-auto mb-6`}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-4xl font-bold text-[#2C3E50] mb-2">{stat.value}</h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecruitersSection({ placements }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-[#F4F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Our Partners
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Top <span className="text-[#2E86C1]">Recruiters</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-3xl mx-auto">
            Our graduates are hired by leading healthcare institutions across the country
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {placements.map((placement, index) => (
            <motion.div
              key={placement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-lg flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={placement.company_logo}
                    alt={placement.company_name}
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <h3 className="font-bold text-[#2C3E50] text-sm">{placement.company_name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AlumniSection({ testimonials }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Hear From Our <span className="text-[#2E86C1]">Alumni</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-[#F4F6F7] to-white p-8 rounded-2xl shadow-lg"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image_url}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-[#2C3E50]">{testimonial.name}</h4>
                  <p className="text-sm text-[#2E86C1]">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">"{testimonial.message}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlacementProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const steps = [
    {
      title: 'Career Counseling',
      description: 'Personalized guidance to help students identify career goals and opportunities',
    },
    {
      title: 'Skill Development',
      description: 'Workshops and training sessions to enhance interview and soft skills',
    },
    {
      title: 'Resume Building',
      description: 'Professional assistance in creating impactful resumes and portfolios',
    },
    {
      title: 'Campus Drives',
      description: 'Regular recruitment drives with top healthcare organizations',
    },
    {
      title: 'Interview Preparation',
      description: 'Mock interviews and feedback sessions to boost confidence',
    },
    {
      title: 'Placement Support',
      description: 'Continuous support until successful placement and beyond',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#F4F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            How We Help
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Our Placement <span className="text-[#2E86C1]">Process</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-[#2C3E50] mb-3 mt-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
