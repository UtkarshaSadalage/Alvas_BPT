"use client";
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FileText, CheckCircle, Calendar, CreditCard, UserCheck, GraduationCap } from 'lucide-react';

export default function Admissions() {
  return (
    <div className="min-h-screen pt-20">
      <HeroSection />
      <EligibilitySection />
      <ApplicationProcess />
      <ImportantDates />
      <FAQSection />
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
            Join Us
          </motion.span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Admissions</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Begin your journey to becoming a skilled physiotherapy professional. Applications are
            now open for the upcoming academic year.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function EligibilitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const programs = [
    {
      title: 'Bachelor of Physiotherapy (BPT)',
      eligibility: [
        '10+2 with Physics, Chemistry, Biology',
        'Minimum 50% aggregate marks',
        'Age: 17-25 years',
        'NEET qualification (if applicable)',
      ],
    },
    {
      title: 'Master of Physiotherapy (MPT)',
      eligibility: [
        'BPT degree from recognized university',
        'Minimum 50% aggregate marks',
        'Valid internship completion certificate',
        'Entrance exam qualification',
      ],
    },
    {
      title: 'Diploma in Physiotherapy',
      eligibility: [
        '10+2 with Science subjects',
        'Minimum 45% aggregate marks',
        'Age: 17-30 years',
        'Basic understanding of biology',
      ],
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
            Requirements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Eligibility <span className="text-[#2E86C1]">Criteria</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-[#F4F6F7] to-white p-8 rounded-2xl shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#2C3E50] mb-6">{program.title}</h3>
              <ul className="space-y-3">
                {program.eligibility.map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-[#48C9B0] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApplicationProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const steps = [
    {
      icon: FileText,
      title: 'Online Application',
      description: 'Fill out the online application form with your personal and academic details',
    },
    {
      icon: UserCheck,
      title: 'Document Verification',
      description: 'Submit required documents for verification including certificates and ID proof',
    },
    {
      icon: Calendar,
      title: 'Entrance Exam',
      description: 'Appear for the entrance examination or submit valid NEET scores',
    },
    {
      icon: CheckCircle,
      title: 'Interview',
      description: 'Attend the personal interview and counseling session with our faculty',
    },
    {
      icon: CreditCard,
      title: 'Fee Payment',
      description: 'Complete the admission process by paying the required fees',
    },
    {
      icon: GraduationCap,
      title: 'Enrollment',
      description: 'Receive confirmation and begin your journey with orientation program',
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
            How to Apply
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Application <span className="text-[#2E86C1]">Process</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-3xl mx-auto">
            Follow these simple steps to complete your admission application
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative bg-white p-8 rounded-2xl shadow-lg"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center mb-6 relative"
              >
                <step.icon className="w-8 h-8 text-white" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#2C3E50] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </motion.div>
              <h3 className="text-xl font-bold text-[#2C3E50] mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#2E86C1] to-[#48C9B0] text-white rounded-full font-semibold text-lg shadow-xl"
          >
            Start Your Application
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

function ImportantDates() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const dates = [
    { event: 'Application Opens', date: 'January 15, 2024' },
    { event: 'Application Deadline', date: 'May 31, 2024' },
    { event: 'Entrance Exam', date: 'June 15, 2024' },
    { event: 'Results Announcement', date: 'June 30, 2024' },
    { event: 'Counseling Sessions', date: 'July 5-10, 2024' },
    { event: 'Classes Begin', date: 'August 1, 2024' },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Timeline
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Important <span className="text-[#2E86C1]">Dates</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {dates.map((item, index) => (
            <motion.div
              key={item.event}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 10 }}
              className="flex items-center justify-between p-6 bg-gradient-to-r from-[#F4F6F7] to-white rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2E86C1] to-[#48C9B0] rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#2C3E50]">{item.event}</h3>
              </div>
              <span className="text-[#2E86C1] font-semibold">{item.date}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const faqs = [
    {
      question: 'What documents are required for admission?',
      answer:
        '10th and 12th mark sheets, transfer certificate, NEET scorecard (if applicable), passport size photos, and identity proof.',
    },
    {
      question: 'Is there any age limit for admission?',
      answer: 'Yes, for BPT and Diploma programs, the age limit is typically 17-25 years.',
    },
    {
      question: 'Are scholarships available?',
      answer:
        'Yes, we offer merit-based scholarships and financial aid to eligible students based on their academic performance.',
    },
    {
      question: 'Can I apply for multiple programs?',
      answer:
        'Yes, you can apply for multiple programs, but you need to submit separate applications for each.',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#F4F6F7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[#2E86C1] font-semibold text-sm uppercase tracking-wider">
            Have Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mt-4">
            Frequently Asked <span className="text-[#2E86C1]">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-lg font-bold text-[#2C3E50] mb-3">{faq.question}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
