"use client";
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase } from 'lucide-react';

const staticFaculty = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    designation: 'Principal & Professor',
    qualification: 'PhD in Physiotherapy',
    specialization: 'Neurology',
    experience_years: 25,
    image_url: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Dr. Sarah D\'Souza',
    designation: 'Associate Professor',
    qualification: 'MPT',
    specialization: 'Musculoskeletal',
    experience_years: 15,
    image_url: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Dr. Michael Chen',
    designation: 'Assistant Professor',
    qualification: 'MPT',
    specialization: 'Sports Physiotherapy',
    experience_years: 10,
    image_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '4',
    name: 'Dr. Priya Mani',
    designation: 'Lecturer',
    qualification: 'BPT, MPT',
    specialization: 'Cardio-Respiratory',
    experience_years: 8,
    image_url: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    // Simulating data fetch
    setFaculty(staticFaculty);
  }, []);

  return (
    <div className="min-h-screen pt-20">
      <HeroSection />
      <FacultyGrid faculty={faculty} />
      <JoinUsSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative py-32 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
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
            Our Team
          </motion.span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Meet Our Faculty</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Learn from experienced professionals who are leaders in their respective fields of
            physiotherapy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FacultyGrid({ faculty }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {faculty.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={member.image_url}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 p-6 flex flex-col justify-end text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <Award className="w-5 h-5 text-[#48C9B0] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-300">Qualification</p>
                          <p className="text-sm font-medium">{member.qualification}</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Briefcase className="w-5 h-5 text-[#48C9B0] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-300">Specialization</p>
                          <p className="text-sm font-medium">{member.specialization}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{member.name}</h3>
                  <p className="text-[#2E86C1] font-semibold text-sm mb-2">{member.designation}</p>
                  <div className="flex items-center text-gray-600 text-sm">
                    <span className="font-semibold text-[#48C9B0]">{member.experience_years}</span>
                    <span className="ml-1">years of experience</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JoinUsSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#F4F6F7] to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-6">
            Join Our <span className="text-[#2E86C1]">Faculty Team</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            We're always looking for passionate and experienced professionals to join our teaching
            faculty. If you're interested in shaping the future of physiotherapy education, we'd
            love to hear from you.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white rounded-full font-semibold text-lg shadow-xl"
          >
            Apply for Faculty Position
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
