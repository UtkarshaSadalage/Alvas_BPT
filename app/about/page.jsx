"use client";
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Target, Eye, Heart, Users, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      <HeroSection />
      <StorySection />
      <VisionMissionSection />
      <TimelineSection />
      <ValuesSection />
      <LeadershipSection />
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
          transition={{ duration: 0.8 }}
          className="text-center text-white"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6"
          >
            Our Story
          </motion.span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Alva's Physiotherapy</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            A legacy of excellence in healthcare education, shaping the future of physiotherapy
            since 1995.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function StorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
              Our Heritage
            </span>
            <h2 className="text-4xl font-bold text-[#2C3E50] mt-4 mb-6">
              Building a Legacy of <span className="text-[#2E86C1]">Healthcare Excellence</span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Alva's Physiotherapy College was established in 1995 with a vision to create
                world-class healthcare professionals who could make a meaningful impact on
                patients' lives through evidence-based practice and compassionate care.
              </p>
              <p>
                Over the past 25+ years, we have grown into one of India's premier physiotherapy
                institutions, recognized for our commitment to academic excellence, cutting-edge
                research, and comprehensive clinical training programs.
              </p>
              <p>
                Our institution is built on the foundation of the Alva's Education Foundation,
                which has been a pioneer in quality education for over seven decades. This rich
                heritage gives our students access to world-class infrastructure, experienced
                faculty, and a strong network of healthcare partnerships.
              </p>
              <p>
                Today, with over 2500 alumni working across the globe, we continue to set
                benchmarks in physiotherapy education and contribute significantly to healthcare
                delivery and research.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="College Building"
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
            />
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Students Learning"
              className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
            />
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Clinical Practice"
              className="rounded-2xl shadow-lg w-full h-64 object-cover -mt-8"
            />
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://images.pexels.com/photos/6111597/pexels-photo-6111597.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Modern Facilities"
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function VisionMissionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-[#F4F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 rounded-2xl shadow-lg"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center mb-6"
            >
              <Eye className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-3xl font-bold text-[#2C3E50] mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To be a globally recognized center of excellence in physiotherapy education,
              research, and clinical practice, producing healthcare professionals who transform
              lives through innovation, compassion, and evidence-based care.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-10 rounded-2xl shadow-lg"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 bg-gradient-to-br from-[#48C9B0] to-[#2E86C1] rounded-full flex items-center justify-center mb-6"
            >
              <Target className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-3xl font-bold text-[#2C3E50] mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To provide comprehensive physiotherapy education that integrates academic excellence
              with hands-on clinical training, foster innovative research, and cultivate ethical,
              skilled professionals committed to advancing healthcare and improving quality of life.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TimelineSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const milestones = [
    { year: '1995', title: 'Foundation', description: 'Alva\'s Physiotherapy College established' },
    { year: '2000', title: 'Accreditation', description: 'Received full accreditation from IAP' },
    { year: '2005', title: 'Research Center', description: 'Established dedicated research wing' },
    { year: '2010', title: 'MPT Program', description: 'Launched postgraduate programs' },
    { year: '2015', title: 'NAAC A+ Rating', description: 'Awarded highest accreditation grade' },
    { year: '2020', title: 'Digital Campus', description: 'State-of-the-art digital infrastructure' },
    { year: '2024', title: 'Global Recognition', description: 'Partnerships with international universities' },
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
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Milestones of <span className="text-[#2E86C1]">Excellence</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#2E86C1] to-[#48C9B0]" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#F4F6F7] hover:border-[#2E86C1] transition-colors"
                >
                  <span className="text-3xl font-bold text-[#2E86C1]">{milestone.year}</span>
                  <h4 className="text-xl font-bold text-[#2C3E50] mt-2 mb-2">
                    {milestone.title}
                  </h4>
                  <p className="text-gray-600">{milestone.description}</p>
                </motion.div>
              </div>

              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center shadow-lg z-10"
              >
                <Award className="w-6 h-6 text-white" />
              </motion.div>

              <div className="w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'Caring for patients with empathy and understanding',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Striving for the highest standards in everything we do',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working together to achieve common goals',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Embracing new ideas and technologies',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#F4F6F7] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Core Values
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            What We <span className="text-[#2E86C1]">Stand For</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-lg text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <value.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold text-[#2C3E50] mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadershipSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Leadership
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4 mb-6">
            Message from the <span className="text-[#2E86C1]">Principal</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#F4F6F7] to-white p-10 rounded-2xl shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Principal"
              className="w-48 h-48 rounded-2xl object-cover shadow-lg"
            />
            <div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-2">Dr. Rajesh Kumar</h3>
              <p className="text-[#2E86C1] font-semibold mb-4">Principal & Professor</p>
              <p className="text-gray-600 leading-relaxed mb-4">
                "Welcome to Alva's Physiotherapy College. Our commitment is to nurture future
                healthcare leaders who will make a positive impact on society through excellence
                in clinical practice, research, and community service."
              </p>
              <p className="text-gray-600 leading-relaxed">
                "We provide a transformative educational experience that combines rigorous
                academics with hands-on clinical training, preparing our students to meet the
                evolving challenges of modern healthcare with confidence and competence."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
