"use client";
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, Users, Award, BookOpen, ArrowRight } from 'lucide-react';

const staticCourses = [
  {
    id: '1',
    title: 'Bachelor of Physiotherapy (BPT)',
    duration: '4.5 Years',
    eligibility: '10+2 with PCB (Physics, Chemistry, Biology) and minimum 50% marks.',
    description: 'A comprehensive program focusing on physical therapy education, research, and clinical training.',
    image_url: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=800',
    seats: 100
  },
  {
    id: '2',
    title: 'Master of Physiotherapy (MPT)',
    duration: '2 Years',
    eligibility: 'BPT degree with minimum 50% marks from a recognized university.',
    description: 'Specialized advanced training in various domains of physiotherapy including Musculoskeletal, Neurology, and Cardio-Respiratory.',
    image_url: 'https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=800',
    seats: 40
  },
  {
    id: '3',
    title: 'PhD in Physiotherapy',
    duration: '3-5 Years',
    eligibility: 'MPT degree with research aptitude and valid entrance scores.',
    description: 'Advanced research-based program for those seeking to contribute to the field through original research and innovation.',
    image_url: 'https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=800',
    seats: 5
  }
];

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    // Simulating data fetch
    setCourses(staticCourses);
  }, []);

  return (
    <div className="min-h-screen pt-20">
      <HeroSection />
      <CoursesGrid courses={courses} onSelectCourse={setSelectedCourse} />
      <WhyChooseSection />
      {selectedCourse && (
        <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative py-32 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] overflow-hidden">
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 20, repeat: Infinity }}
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
            Academic Programs
          </motion.span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Courses</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Choose from our range of accredited programs designed to build expertise and advance
            your career in physiotherapy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CoursesGrid({ courses, onSelectCourse }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 cursor-pointer"
              onClick={() => onSelectCourse(course)}
            >
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={course.image_url}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-[#2E86C1]/90 flex items-center justify-center"
                >
                  <span className="text-white font-semibold flex items-center space-x-2">
                    <span>View Details</span>
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </motion.div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white text-sm font-semibold rounded-full">
                    {course.duration}
                  </span>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{course.seats} seats</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#2C3E50] mb-3 line-clamp-2">
                  {course.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{course.description}</p>

                <div className="flex items-center text-[#2E86C1] font-semibold text-sm">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const benefits = [
    {
      icon: Award,
      title: 'Accredited Programs',
      description: 'All courses recognized by IAP and approved by regulatory bodies',
    },
    {
      icon: BookOpen,
      title: 'Comprehensive Curriculum',
      description: 'Balanced mix of theory, practical sessions, and clinical rotations',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Learn from experienced professionals with diverse specializations',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Modern teaching methods with digital resources and hands-on training',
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
            Why Choose Our Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Comprehensive <span className="text-[#2E86C1]">Learning Experience</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold text-[#2C3E50] mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseModal({ course, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-80">
          <img src={course.image_url} alt={course.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-2xl"
          >
            ×
          </button>
          <div className="absolute bottom-6 left-6">
            <h2 className="text-3xl font-bold text-white mb-2">{course.title}</h2>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
              {course.duration}
            </span>
          </div>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-[#2E86C1]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#2E86C1]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#2C3E50] mb-1">Duration</h4>
                <p className="text-gray-600">{course.duration}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-[#2E86C1]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-[#2E86C1]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#2C3E50] mb-1">Available Seats</h4>
                <p className="text-gray-600">{course.seats} seats per year</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Course Overview</h3>
            <p className="text-gray-600 leading-relaxed">{course.description}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Eligibility</h3>
            <p className="text-gray-600 leading-relaxed">{course.eligibility}</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full px-8 py-4 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white rounded-full font-semibold text-lg shadow-lg"
          >
            Apply Now
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
