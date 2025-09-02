// File: client/src/pages/Home.jsx
// File: client/src/pages/Home.jsx
import { useEffect, useState } from "react";
import { FaUniversity, FaGraduationCap, FaChalkboardTeacher, FaUsers, FaChartLine, FaBullseye } from "react-icons/fa";
import { FiActivity, FiUsers as FiUserGroup, FiLayers } from "react-icons/fi";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import mahaliaImg from "../assets/mahila.png";
import CountUp from 'react-countup';
import { useInView } from "react-intersection-observer";
import Typewriter from "typewriter-effect";
import AOS from "aos";
import "aos/dist/aos.css";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const StatCard = ({ countEnd, label, delay }) => {
  const { ref, inView } = useInView({ triggerOnce: true });
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (inView) setStart(true);
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className="bg-gradient-to-br from-white to-[#f3f3ff] shadow-lg hover:shadow-indigo-300 transition-all p-6 rounded-2xl text-center cursor-default"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-4xl font-extrabold text-[#1d1fe0] mb-2">
        <CountUp start={0} end={countEnd} duration={2} delay={0} redraw preserveValue>
          {({ countUpRef, start }) => {
            if (inView) start();
            return <span ref={countUpRef} />;
          }}
        </CountUp>
        +
      </h3>
      <p className="text-gray-600 text-lg">{label}</p>
    </motion.div>
  );
};

const suggestions = [
  "Search features...",
  "Try 'Student Dashboard'",
  "Try 'About Us'",
  "Try 'Teacher Tools'",
  "Try 'Parent Access'",
  "Try 'Review'",
];

const reviews = [
  { name: "John Doe", role: "Student", text: "Campus Connect helped me stay on top of my assignments and placement prep!" },
  { name: "Priya Sharma", role: "Parent", text: "I can now track my son’s academic progress in real-time. Amazing portal!" },
  { name: "Anil Kumar", role: "Teacher", text: "Uploading materials and evaluating assignments is so smooth now!" },
];

export default function Home() {
  const [placeholderText, setPlaceholderText] = useState(suggestions[0]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000 });
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % suggestions.length;
      setPlaceholderText(suggestions[index]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const handleSearch = () => {
    const q = query.toLowerCase().trim();
    if (q.includes("about")) {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("review")) {
      document.getElementById("review")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/auth";
    }
  };

  return (
    <div className="font-sans">
      <Navbar />

      <section id="home" className="relative min-h-screen bg-[#f4f7ff] pt-32 px-6 md:px-20 overflow-hidden">
<Particles
  id="tsparticles"
  init={particlesInit}
  className="absolute top-0 left-0 w-full h-full z-0"
  options={{
    fullScreen: false,
    background: {
      color: {
        value: "transparent",
      },
    },
    interactivity: {
      events: {
        onHover: { enable: false },
        onClick: { enable: false },
        resize: true,
      },
    },
    particles: {
      number: {
        value: 40, // lower density
        density: {
          enable: true,
          area: 1000, // spread out more
        },
      },
      color: {
        value: "#726bff",
      },
      shape: {
        type: ["circle", "edge"], // circle + line
      },
      opacity: {
        value: 0.5,
        animation: {
          enable: false,
        },
      },
      size: {
        value: { min: 2.0, max: 3.5 },
        animation: {
          enable: false,
        },
      },
      links: {
        enable: true,
        distance: 130,
        color: "#726bff",
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.6,
        direction: "none", // multi-direction flow
        outModes: {
          default: "wrap",
        },
        random: true,
        straight: false,
      },
      life: {
        count: 0,
      },
    },
    detectRetina: true,
  }}
/>




        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320"><path fill="#eef5ff" fillOpacity="1" d="M0,96L60,122.7C120,149,240,203,360,218.7C480,235,600,213,720,186.7C840,160,960,128,1080,133.3C1200,139,1320,181,1380,202.7L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path></svg>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="md:w-1/2 text-center md:text-left md:pl-10">
            <p className="text-green-600 font-semibold text-sm md:text-base mb-3">
              🌟 One portal for your campus
            </p>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight"
            >
              Campus Connect:&nbsp;
              <span className="text-indigo-600">
                <Typewriter
                  options={{
                    strings: ["Simplify.", "Track.", "Succeed."],
                    autoStart: true,
                    loop: true,
                    delay: 75,
                    deleteSpeed: 40,
                  }}
                />
              </span>
            </motion.h1>
            <p className="text-base md:text-lg text-gray-600 mt-6 max-w-xl leading-relaxed">
              A smart platform for students, teachers, and parents to stay connected and organized.
            </p>
            <div className="mt-8 w-full max-w-lg flex items-center bg-white rounded-full shadow-xl overflow-hidden">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder={placeholderText}
                className="flex-grow px-5 py-4 outline-none text-base"
              />
              <button onClick={handleSearch} className="bg-[#1d1fe0] text-white px-6 py-4 rounded-full hover:bg-indigo-700">
                🔍
              </button>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 justify-center md:justify-start text-gray-800 text-base md:text-lg font-medium">
              <span className="flex items-center space-x-2">
                <FiActivity className="text-[#1d1fe0] text-2xl" />
                <span>Dashboards</span>
              </span>
              <span className="flex items-center space-x-2">
                <FiUserGroup className="text-[#1d1fe0] text-2xl" />
                <span>Parent Link</span>
              </span>
              <span className="flex items-center space-x-2">
                <FiLayers className="text-[#1d1fe0] text-2xl" />
                <span>Academic Tools</span>
              </span>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <motion.img
              src={mahaliaImg}
              alt="Campus Connect"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="w-full max-w-md md:max-w-xl lg:max-w-2xl drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Role Cards */}
      <section className="py-20 bg-[#eef5ff]">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Who Is This For?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
          <motion.div whileHover={{ scale: 1.05 }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white shadow-md rounded-xl p-6 text-center border">
            <h3 className="text-xl font-semibold text-[#1d1fe0] mb-2">🎓 Students</h3>
            <p className="text-gray-600 text-sm">Track your academics, access resources, stay prepared for placements.</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white shadow-md rounded-xl p-6 text-center border">
            <h3 className="text-xl font-semibold text-[#1d1fe0] mb-2">👩‍🏫 Teachers</h3>
            <p className="text-gray-600 text-sm">Upload materials, manage student data, simplify evaluation.</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white shadow-md rounded-xl p-6 text-center border">
            <h3 className="text-xl font-semibold text-[#1d1fe0] mb-2">👨‍👩‍👧 Parents</h3>
            <p className="text-gray-600 text-sm">Stay informed on your child’s academic performance and progress.</p>
          </motion.div>
        </div>
      </section>


      {/* Remaining Sections Stay Unchanged */}


{/* Stats Section */}
<section className="py-20 bg-[#eef5ff] text-center">
  <h2 className="text-3xl font-bold text-gray-800 mb-10">Our Impact</h2>
  <motion.div
    className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={{
      visible: {
        transition: {
          staggerChildren: 0.3,
        },
      },
    }}
  >
    <StatCard countEnd={300} label="Students Enrolled" delay={0.1} />
    <StatCard countEnd={20} label="Faculty Members" delay={0.2} />
    <StatCard countEnd={5} label="Years Active" delay={0.3} />
  </motion.div>
</section>





      {/* About Section */}
     <section id="about" className="py-20 px-4 bg-white">
  <div className="text-center mb-10" data-aos="fade-up">
    <h2 className="text-3xl font-bold text-gray-900 mb-4">About Us</h2>
    <p className="max-w-2xl mx-auto text-gray-600 text-lg">
      Campus Connect is a digital platform that enables students, faculty, and parents to collaborate, manage academics, track progress, and ensure career success.
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
    {/* Card 1 */}
    <div
      className="bg-[#f8f6ff] rounded-3xl p-8 shadow-md transition duration-300 hover:shadow-xl hover:scale-105"
      data-aos="zoom-in"
    >
      <div className="mb-6 flex justify-center">
        <FaUsers className="text-6xl text-[#726bff]" />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
        Flexible Learning
      </h3>
      <p className="text-gray-700 text-center">
        A learning which suits individual or group learning paces and preferences.
      </p>
    </div>

    {/* Card 2 */}
    <div
      className="bg-[#fff3f5] rounded-3xl p-8 shadow-md transition duration-300 hover:shadow-xl hover:scale-105"
      data-aos="zoom-in"
    >
      <div className="mb-6 flex justify-center">
        <FaChartLine className="text-6xl text-[#726bff]" />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
        Industry Aligned
      </h3>
      <p className="text-gray-700 text-center">
        Content that addresses specific industry trends or company needs.
      </p>
    </div>

    {/* Card 3 */}
    <div
      className="bg-[#fff7f0] rounded-3xl p-8 shadow-md transition duration-300 hover:shadow-xl hover:scale-105"
      data-aos="zoom-in"
    >
      <div className="mb-6 flex justify-center">
        <FaBullseye className="text-6xl text-[#726bff]" />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
        Targeted Engagement
      </h3>
      <p className="text-gray-700 text-center">
        Higher engagement rate as we design with a specific target audience in mind.
      </p>
    </div>
  </div>
</section>



      {/* Review Section */}
      <section id="review" className="py-20 bg-[#f5f9ff] text-center">
  <h2 className="text-3xl font-bold text-gray-900 mb-10" data-aos="fade-up">What People Say</h2>
  <div className="grid md:grid-cols-3 gap-6 px-4">
    {reviews.map((r, i) => (
      <motion.div
        key={i}
        whileHover={{ scale: 1.05 }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.2 }}
        className="bg-white p-6 rounded-xl shadow-md"
      >
        <p className="text-gray-700 italic mb-4">"{r.text}"</p>
        <h4 className="text-[#726bff] font-bold">{r.name}</h4>
        <p className="text-sm text-gray-500">{r.role}</p>
      </motion.div>
    ))}
  </div>
</section>


      <Footer />
    </div>
  );
}
