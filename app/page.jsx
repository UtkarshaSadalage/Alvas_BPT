"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, BookOpen, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';

const staticTestimonials = [
  {
    id: '1',
    name: 'Ananya Sharma',
    role: 'BPT Student',
    message: "The clinical exposure at Alva's is unparalleled. The faculty is extremely supportive and the facilities are world-class.",
    image_url: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    id: '2',
    name: 'Rahul Varma',
    role: 'Alumni (2020 Batch)',
    message: "Alva's prepared me perfectly for my career in sports physiotherapy. I'm now working with a top sports team thanks to the foundation here.",
    image_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    id: '3',
    name: 'Sneha Patel',
    role: 'MPT Student',
    message: 'The research opportunities and advanced labs here allow us to explore new frontiers in rehabilitative care.',
    image_url: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  }
];

const staticCourses = [
  {
    id: '1',
    title: 'Bachelor of Physiotherapy (BPT)',
    duration: '4.5 Years',
    description: 'A comprehensive program focusing on physical therapy education, research, and clinical training.',
    image_url: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    title: 'Master of Physiotherapy (MPT)',
    duration: '2 Years',
    description: 'Specialized advanced training in various domains of physiotherapy including Musculoskeletal, Neurology, and Cardio-Respiratory.',
    image_url: 'https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    title: 'PhD in Physiotherapy',
    duration: '3-5 Years',
    description: 'Advanced research-based program for those seeking to contribute to the field through original research and innovation.',
    image_url: 'https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Home() {
  const [testimonials, setTestimonials] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Simulating data fetch
    setTestimonials(staticTestimonials);
    setCourses(staticCourses);
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <CoursesPreview courses={courses} />
      <FeaturesSection />
      <TestimonialsSection testimonials={testimonials} />
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F6F7] via-white to-[#F4F6F7]">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#2E86C1]/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#48C9B0]/20 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-[#2E86C1]/10 to-[#48C9B0]/10 rounded-full text-[#2E86C1] font-semibold text-sm mb-6"
          >
            Excellence in Healthcare Education Since 1995
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-[#2C3E50] mb-6 leading-tight"
          >
            Empowering Movement,
            <br />
            <span className="bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] bg-clip-text text-transparent">
              Restoring Life
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Discover excellence in physiotherapy education with state-of-the-art facilities,
            experienced faculty, and comprehensive clinical training programs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/admissions">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(46, 134, 193, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white rounded-full font-semibold text-lg shadow-xl flex items-center space-x-2"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
            <Link href="/courses">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#2E86C1] rounded-full font-semibold text-lg shadow-lg border-2 border-[#2E86C1] hover:bg-[#2E86C1] hover:text-white transition-colors"
              >
                Explore Courses
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20"
        >
          <img
            src="https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Physiotherapy Training"
            className="rounded-2xl shadow-2xl mx-auto max-w-5xl w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    { icon: Award, value: '98%', label: 'Placement Rate' },
    { icon: Users, value: '2500+', label: 'Alumni Network' },
    { icon: BookOpen, value: '50+', label: 'Expert Faculty' },
    { icon: TrendingUp, value: '25+', label: 'Years of Excellence' },
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <stat.icon className="w-8 h-8 text-white" />
              </motion.div>
              <motion.h3
                className="text-4xl font-bold text-white mb-2"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
              >
                {stat.value}
              </motion.h3>
              <p className="text-white/90 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const highlights = [
    'NAAC A+ Accredited Institution',
    'State-of-the-art Infrastructure',
    'Clinical Training in Premier Hospitals',
    'Research & Innovation Hub',
  ];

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
              About Alva's
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4 mb-6">
              Pioneering Excellence in{' '}
              <span className="text-[#2E86C1]">Physiotherapy Education</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Established in 1995, Alva's Physiotherapy College has been at the forefront of
              healthcare education, producing skilled professionals who make a difference in
              patients' lives through compassionate care and evidence-based practice.
            </p>
            <div className="space-y-3 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle className="w-6 h-6 text-[#48C9B0] flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{highlight}</span>
                </motion.div>
              ))}
            </div>
            <Link href="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white rounded-full font-semibold shadow-lg flex items-center space-x-2"
              >
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="About Alva's"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#2E86C1]/20 to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#48C9B0] to-[#2E86C1] rounded-full blur-2xl opacity-50"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CoursesPreview({ courses }) {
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
            Our Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4 mb-6">
            Comprehensive <span className="text-[#2E86C1]">Course Offerings</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Choose from our range of accredited programs designed to build expertise
            and advance your career in physiotherapy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden group">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={course.image_url}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-[#2E86C1] text-white text-sm font-semibold rounded-full">
                    {course.duration}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#2C3E50] mb-3">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{course.description}</p>
                <Link href="/courses">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-[#2E86C1] font-semibold text-sm flex items-center space-x-2"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/courses">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-[#2E86C1] rounded-full font-semibold shadow-lg border-2 border-[#2E86C1] hover:bg-[#2E86C1] hover:text-white transition-colors"
            >
              View All Courses
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const features = [
    {
      title: 'Modern Infrastructure',
      description: 'World-class labs and equipment for comprehensive practical training',
      icon: '🏥',
    },
    {
      title: 'Expert Faculty',
      description: 'Learn from experienced professionals with diverse specializations',
      icon: '👨‍⚕️',
    },
    {
      title: 'Clinical Excellence',
      description: 'Hands-on training in top hospitals and rehabilitation centers',
      icon: '⚕️',
    },
    {
      title: 'Research Focus',
      description: 'Cutting-edge research opportunities and innovation programs',
      icon: '🔬',
    },
    {
      title: 'Industry Connect',
      description: 'Strong partnerships with leading healthcare institutions',
      icon: '🤝',
    },
    {
      title: 'Career Support',
      description: 'Dedicated placement cell with excellent job opportunities',
      icon: '📈',
    },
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
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            What Sets Us <span className="text-[#2E86C1]">Apart</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white to-[#F4F6F7] border border-gray-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-[#2C3E50] mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ testimonials }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#F4F6F7] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Hear From Our <span className="text-[#2E86C1]">Students</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image_url}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-[#2C3E50]">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed italic">"{testimonial.message}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] relative overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Join Alva's Physiotherapy College and become part of a legacy of excellence in
            healthcare education. Applications are now open!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#2E86C1] rounded-full font-semibold text-lg shadow-xl"
              >
                Apply Now
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent text-white rounded-full font-semibold text-lg border-2 border-white hover:bg-white hover:text-[#2E86C1] transition-colors"
              >
                Contact Us
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
