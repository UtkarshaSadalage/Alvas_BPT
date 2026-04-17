"use client";
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const staticFacilities = [
  {
    id: '1',
    name: 'Advanced Anatomy Lab',
    description: 'Equipped with the latest anatomical models and virtual dissection tables for deep understanding of human anatomy.',
    image_url: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Lab'
  },
  {
    id: '2',
    name: 'Clinical Training Center',
    description: 'Hands-on practice area where students learn patient assessment and therapeutic techniques under expert guidance.',
    image_url: 'https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Hospital'
  },
  {
    id: '3',
    name: 'Electrotherapy Department',
    description: 'State-of-the-art equipment including IFT, TENS, Ultrasound, and Laser for physical rehabilitation.',
    image_url: 'https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Equipment'
  },
  {
    id: '4',
    name: 'Main Auditorium',
    description: 'A spacious, modern auditorium for hosting seminars, conferences, and cultural events.',
    image_url: 'https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'General'
  }
];

export default function Facilities() {
  const [facilities, setFacilities] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Simulating data fetch
    setFacilities(staticFacilities);
  }, []);

  const categories = ['All', 'Lab', 'Hospital', 'Equipment', 'General'];
  const filtered = filter === 'All' ? facilities : facilities.filter((f) => f.category === filter);

  return (
    <div className="min-h-screen pt-20">
      <HeroSection />
      <FilterSection categories={categories} filter={filter} setFilter={setFilter} />
      <FacilitiesGrid facilities={filtered} />
      <CTASection />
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
            Infrastructure
          </motion.span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">World-Class Facilities</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            State-of-the-art infrastructure designed to provide comprehensive hands-on training
            and research opportunities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FilterSection({ categories, filter, setFilter }) {
  return (
    <div className="bg-white py-8 sticky top-20 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
                filter === category
                  ? 'bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function FacilitiesGrid({ facilities }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-[#F4F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="relative h-80 overflow-hidden group">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={facility.image_url}
                  alt={facility.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-[#2E86C1] text-white text-sm font-semibold rounded-full">
                    {facility.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-3">{facility.name}</h3>
                <p className="text-gray-600 leading-relaxed">{facility.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-6">
            Experience Our Campus
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Schedule a campus tour to see our world-class facilities in person and meet our
            faculty and students.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white rounded-full font-semibold text-lg shadow-xl"
          >
            Schedule a Tour
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
