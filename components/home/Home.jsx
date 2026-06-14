// app/page.js (Home Page)
"use client"
import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  FaQrcode, 
  FaFaceSmile, 
  FaMicrophone, 
  FaMobileScreen, 
  FaChartBar, 
  FaUsers, 
  FaShieldHalved, 
  FaClock,
  FaCircleCheck,
  FaArrowRight,
  FaStar,
  FaGraduationCap,
  FaCalendarCheck,
  FaCamera,
  FaUserCheck,
  FaLayerGroup,
  FaDatabase,
  FaCode,
  FaBrain,
  FaReact
} from 'react-icons/fa6'
import { MdGroups, MdTouchApp, MdAutoAwesome, MdSecurity } from 'react-icons/md'
import { SiNextdotjs, SiMysql, SiPrisma } from 'react-icons/si'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const heroRef = useRef(null)
  const techStackRef = useRef(null)
  const problemRef = useRef(null)
  const solutionRef = useRef(null)
  const architectureRef = useRef(null)
  const featuresRef = useRef(null)
  const techDetailsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from('.hero-content', {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out'
      })

      gsap.from('.hero-visual', {
        opacity: 0,
        scale: 0.8,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3
      })

      // Problem Section Animation
      gsap.from('.problem-card', {
        scrollTrigger: {
          trigger: problemRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      })

      // Solution Steps Animation
      gsap.from('.solution-step', {
        scrollTrigger: {
          trigger: solutionRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      })

      // Architecture Animation
      gsap.from('.arch-layer', {
        scrollTrigger: {
          trigger: architectureRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        x: 60,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      })

      // Features Animation
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      })

      // Tech Details Animation
      gsap.from('.tech-item', {
        scrollTrigger: {
          trigger: techDetailsRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <> 
      <main className="min-h-screen bg-white">
        {/* Hero Section - Your Project Introduction */}
        <section id="#" className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-30 blur-3xl"></div>
            <div className="absolute bottom-20 left-0 w-96 h-96 bg-indigo-100 rounded-full opacity-30 blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="hero-content space-y-8">
                <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full">
                  <MdAutoAwesome className="text-xl" />
                  <span className="text-sm font-medium">Full Stack Project • Resume Portfolio</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  AI Attendance Portal
                  <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mt-2">
                    Face & Voice Recognition System
                  </span>
                </h1>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  A full-stack web application that automates attendance marking using 
                  <strong className="text-gray-800"> artificial intelligence</strong>. Built with 
                  Next.js and MySQL, featuring dual biometric verification through 
                  <strong className="text-gray-800"> face recognition</strong> and 
                  <strong className="text-gray-800"> voice analysis</strong>.
                </p>

                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <SiNextdotjs /> Next.js 14
                  </span>
                  <span className="px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <SiMysql /> MySQL
                  </span>
                  <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <FaBrain /> AI/ML Integration
                  </span>
                  <span className="px-4 py-2 bg-orange-50 text-orange-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <FaReact /> React
                  </span>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <a href="#problem" className="group inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition-all duration-300">
                    View Project Details
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="#features" className="inline-flex items-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-xl font-medium border-2 border-gray-200 hover:border-gray-400 transition-all duration-300">
                    Technical Features
                  </a>
                </div>
              </div>
              
              {/* Hero Visual - Database Schema Preview */}
              <div className="hero-visual relative">
                <div className="relative w-full max-w-lg mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl transform rotate-3 opacity-20"></div>
                  <div className="relative bg-white rounded-3xl shadow-2xl p-6 border border-gray-100">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                      <span className="text-xs text-gray-400 ml-2">Database Schema</span>
                    </div>
                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex items-start gap-2">
                        <FaDatabase className="text-blue-500 mt-0.5" />
                        <div>
                          <span className="text-purple-600 font-semibold">ai_user</span>
                          <span className="text-gray-500"> • id, name, email, role</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <FaDatabase className="text-blue-500 mt-0.5" />
                        <div>
                          <span className="text-purple-600 font-semibold">classes</span>
                          <span className="text-gray-500"> • id, name, teacher_id</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <FaDatabase className="text-blue-500 mt-0.5" />
                        <div>
                          <span className="text-purple-600 font-semibold">attendance</span>
                          <span className="text-gray-500"> • status, timing</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <FaDatabase className="text-green-500 mt-0.5" />
                        <div>
                          <span className="text-purple-600 font-semibold">face_profile</span>
                          <span className="text-gray-500"> • AI recognition data</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <FaDatabase className="text-green-500 mt-0.5" />
                        <div>
                          <span className="text-purple-600 font-semibold">voice_profile</span>
                          <span className="text-gray-500"> • Voice samples</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Problem I Solved */}
        <section id="problem" ref={problemRef} className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                The Problem I Set Out to Solve
              </h2>
              <p className="text-gray-600 mb-12 text-lg">
                Traditional attendance systems are time-consuming, prone to proxy attendance, 
                and lack real-time tracking. I wanted to build something that combines 
                <strong> AI, web technologies, and database design</strong> to create an 
                automated, foolproof solution.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="problem-card bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <FaClock className="text-red-600" />
                    </div>
                    <h3 className="font-bold text-gray-900">Manual Process</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Teachers spend 5-10 minutes per class taking attendance manually, 
                    which adds up to hours of lost teaching time each week.
                  </p>
                </div>

                <div className="problem-card bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <MdSecurity className="text-red-600" />
                    </div>
                    <h3 className="font-bold text-gray-900">Proxy Attendance</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Students can mark attendance for absent friends, making the entire 
                    system unreliable and defeating its purpose.
                  </p>
                </div>

                <div className="problem-card bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <FaChartBar className="text-red-600" />
                    </div>
                    <h3 className="font-bold text-gray-900">No Analytics</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Existing solutions don't provide insights into attendance patterns, 
                    late arrivals, or class engagement metrics.
                  </p>
                </div>

                <div className="problem-card bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <FaUsers className="text-red-600" />
                    </div>
                    <h3 className="font-bold text-gray-900">Scalability Issues</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Large classes and multiple sections make traditional roll-call 
                    methods inefficient and error-prone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* My Solution Architecture */}
        <section id="solution" ref={solutionRef} className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                How I Built the Solution
              </h2>
              <p className="text-gray-600 mb-12 text-lg">
                I designed a complete system from database schema to frontend, integrating 
                AI APIs for biometric verification. Here's the step-by-step architecture 
                I implemented:
              </p>
              
              <div className="space-y-6">
                {solutionSteps.map((step, index) => (
                  <div key={index} className="solution-step flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <step.icon className="text-blue-600" />
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {step.tech.map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-white border border-gray-200 rounded text-xs text-gray-600">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Database Architecture */}
        <section id="architecture" ref={architectureRef} className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Database Design & Architecture
              </h2>
              <p className="text-gray-600 mb-12 text-lg">
                I designed a normalized MySQL database with 6 interconnected tables, 
                ensuring data integrity through foreign keys and unique constraints:
              </p>
              
              <div className="space-y-4">
                {databaseTables.map((table, index) => (
                  <div key={index} className="arch-layer bg-white p-6 rounded-xl border border-gray-200">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 font-mono">{table.name}</h3>
                        <p className="text-sm text-gray-500">{table.purpose}</p>
                      </div>
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        {table.records}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {table.columns.map((col, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-mono">
                          {col}
                        </span>
                      ))}
                    </div>
                    {table.relations && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <span className="text-xs text-gray-500">Relations: </span>
                        <span className="text-xs text-blue-600 font-mono">{table.relations}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Technical Features */}
        <section id="features" ref={featuresRef} className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Key Technical Implementations
              </h2>
              <p className="text-gray-600 mb-12 text-lg">
                These are the core features I implemented that make this project stand out. 
                Each component required careful planning and integration:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {technicalFeatures.map((feature, index) => (
                  <div 
                    key={index}
                    className="feature-card group bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="text-xl text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                        <p className="text-xs text-blue-600 mt-2 font-medium">{feature.techStack}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack Details */}
        <section id="tech-stack" ref={techDetailsRef} className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Technology Stack
              </h2>
              <p className="text-gray-600 mb-12 text-lg">
                Tools and technologies I used to build this full-stack application
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {techStack.map((tech, index) => (
                  <div key={index} className="tech-item bg-white p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300">
                    <tech.icon className="text-3xl mx-auto mb-2 text-blue-600" />
                    <p className="text-sm font-medium text-gray-800">{tech.name}</p>
                    <p className="text-xs text-gray-500">{tech.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What I Learned */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Challenges & Learning Outcomes
              </h2>
              <p className="text-gray-600 mb-12 text-lg">
                Building this project taught me valuable lessons about full-stack development, 
                AI integration, and system design:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {learnings.map((item, index) => (
                  <div key={index} className="flex gap-3 p-4 bg-gray-50 rounded-xl">
                    <FaCircleCheck className="text-green-500 text-xl mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main> 
    </>
  )
}

const solutionSteps = [
  {
    icon: FaDatabase,
    title: "Database Schema Design",
    description: "Designed a normalized MySQL database with 6 tables (users, classes, class_students, class_timing, attendance, face_profile, voice_profile) with proper foreign key relationships and unique constraints to ensure data integrity.",
    tech: ["MySQL", "Foreign Keys", "Unique Constraints", "ENUM Types"]
  },
  {
    icon: FaCode,
    title: "Role-Based Authentication",
    description: "Implemented dual-role system (Teacher/Student) with QR code-based enrollment flow. Teachers generate unique QR codes for each class, which students scan to register and enroll automatically.",
    tech: ["Next.js", "JWT", "QR Generation", "Middleware"]
  },
  {
    icon: FaBrain,
    title: "AI Biometric Integration",
    description: "Integrated face recognition and voice verification APIs. Students register their biometric profiles (face images + voice samples), which are used to verify identity during attendance marking.",
    tech: ["AI/ML APIs", "Face Detection", "Voice Analysis", "Image Processing"]
  },
  {
    icon: FaMobileScreen,
    title: "Responsive Dashboard",
    description: "Built separate dashboards for teachers (class management, attendance reports, student analytics) and students (enrolled classes, attendance history) with GSAP animations for smooth UX.",
    tech: ["React", "GSAP", "Tailwind CSS", "Chart.js"]
  }
]

const databaseTables = [
  {
    name: "ai_user",
    purpose: "Core user management with role-based access",
    records: "User profiles",
    columns: ["id (PK)", "user_name", "user_email (UNIQUE)", "user_phone (UNIQUE)", "user_password (TEXT)", "user_image", "user_role (ENUM)"],
    relations: "Referenced by: classes (teacher), attendance (student)"
  },
  {
    name: "classes",
    purpose: "Class management linked to teacher",
    records: "Class definitions",
    columns: ["id (PK)", "class_name", "class_desc", "class_teacher (FK→ai_user)", "total_students"],
    relations: "FK: class_teacher → ai_user(id)"
  },
  {
    name: "class_students",
    purpose: "Many-to-many relationship between students and classes",
    records: "Enrollment records",
    columns: ["id (PK)", "class_id (FK)", "student_id (FK)", "UNIQUE(class_id, student_id)"],
    relations: "FKs: class_id → classes, student_id → ai_user"
  },
  {
    name: "attendance",
    purpose: "Track attendance with status and timing",
    records: "Attendance records",
    columns: ["id (PK)", "student_id (FK)", "class_id (FK)", "timing_id (FK)", "student_status (ENUM)", "attendance_status (ENUM)", "mark_attendance"],
    relations: "FKs: student_id, class_id, timing_id"
  },
  {
    name: "face_profile",
    purpose: "Store face recognition data for AI verification",
    records: "Biometric data",
    columns: ["id (PK)", "student_id (FK)", "face_image (TEXT)", "created_at"],
    relations: "FK: student_id → ai_user(id)"
  },
  {
    name: "voice_profile",
    purpose: "Store voice samples for voice verification",
    records: "Voice samples",
    columns: ["id (PK)", "student_id (FK)", "voice_file (TEXT)", "created_at"],
    relations: "FK: student_id → ai_user(id)"
  }
]

const technicalFeatures = [
  {
    icon: FaFaceSmile,
    title: "Face Recognition Attendance",
    description: "Students' faces are scanned and matched against stored profiles using AI algorithms. This eliminates proxy attendance completely. Teachers can also upload group photos for batch attendance marking.",
    techStack: "Tech: AI Face Detection API, Image Processing, Canvas API"
  },
  {
    icon: FaMicrophone,
    title: "Voice Verification System",
    description: "Dual-layer authentication using voice biometrics. Students provide voice samples during registration, which are analyzed for unique voice patterns and matched during attendance.",
    techStack: "Tech: Voice Analysis API, Audio Processing, Web Audio API"
  },
  {
    icon: FaQrcode,
    title: "QR-Based Enrollment Flow",
    description: "Teachers generate unique QR codes for each class. Students scan these codes to create accounts and automatically enroll in the correct class, eliminating manual data entry.",
    techStack: "Tech: QR Code Generation, Dynamic Routing, Form Validation"
  },
  {
    icon: FaUsers,
    title: "Class Management Dashboard",
    description: "Teachers can create/manage multiple classes, view student lists, track attendance percentages, and identify frequently absent students through detailed analytics.",
    techStack: "Tech: React Context, State Management, REST APIs"
  },
  {
    icon: FaChartBar,
    title: "Attendance Analytics & Reports",
    description: "Real-time attendance tracking with late/on-time classification. Generates reports showing attendance trends, individual student records, and class performance metrics.",
    techStack: "Tech: Chart.js, Data Visualization, SQL Aggregation"
  },
  {
    icon: FaShieldHalved,
    title: "Security Implementation",
    description: "Password hashing, JWT authentication, middleware protection for routes, input sanitization, and encrypted storage for biometric data ensuring enterprise-grade security.",
    techStack: "Tech: JWT, bcrypt, Middleware, Data Encryption"
  }
]

const techStack = [
  { icon: SiNextdotjs, name: "Next.js 14", category: "Frontend Framework" },
  { icon: FaReact, name: "React 18", category: "UI Library" },
  { icon: SiMysql, name: "MySQL", category: "Database" },
  { icon: FaCode, name: "REST APIs", category: "Backend" },
  { icon: FaBrain, name: "AI/ML APIs", category: "Biometric Auth" },
  { icon: FaMobileScreen, name: "Responsive", category: "Mobile-First" },
  { icon: MdSecurity, name: "JWT Auth", category: "Authentication" },
  { icon: FaLayerGroup, name: "GSAP", category: "Animations" }
]

const learnings = [
  {
    title: "Database Normalization",
    description: "Learned to design efficient database schemas with proper relationships, constraints, and indexing for optimal query performance."
  },
  {
    title: "AI API Integration",
    description: "Gained experience integrating third-party AI services for face recognition and voice analysis, handling API responses and error states."
  },
  {
    title: "Full-Stack Architecture",
    description: "Understood how frontend, backend, database, and external services work together in a production-grade application."
  },
  {
    title: "User Experience Design",
    description: "Created intuitive flows for both teachers and students, considering different user roles and their specific needs."
  },
  {
    title: "Security Best Practices",
    description: "Implemented authentication, authorization, data encryption, and secure API endpoints following industry standards."
  },
  {
    title: "Performance Optimization",
    description: "Optimized database queries, implemented lazy loading, and used GSAP for smooth animations without performance impact."
  }
]