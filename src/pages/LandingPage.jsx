import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  ChevronLeft, 
  ChevronRight, 
  Target, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Award, 
  BookOpen,
  Star,
  CheckCircle,
  ArrowRight,
  Play,
  Globe,
  Shield,
  Clock
} from 'lucide-react'
import Logo from '../components/Logo'

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Master Cryptocurrency Trading",
      subtitle: "Learn professional trading strategies from industry experts and start your journey to financial freedom",
      image: "/api/placeholder/800/400",
      cta: "Start Learning Today"
    },
    {
      title: "Build Wealth Through Smart Investing",
      subtitle: "Discover proven investment techniques in digital assets and blockchain technology with hands-on guidance",
      image: "/api/placeholder/800/400",
      cta: "Explore Programs"
    },
    {
      title: "Join Nigeria's Premier Trading Academy",
      subtitle: "Connect with successful traders and build your financial future with comprehensive education and support",
      image: "/api/placeholder/800/400",
      cta: "Join Community"
    }
  ]

  const stats = [
    { number: "500+", label: "Students Trained", icon: Users },
    { number: "95%", label: "Success Rate", icon: TrendingUp },
    { number: "₦2M+", label: "Student Profits", icon: DollarSign },
    { number: "24/7", label: "Support Available", icon: Clock }
  ]

  const features = [
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description: "From basics to advanced strategies, our structured program covers everything you need to succeed in crypto trading."
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Learn directly from successful traders with years of experience in cryptocurrency and traditional markets."
    },
    {
      icon: Globe,
      title: "Online & Physical Classes",
      description: "Choose between flexible online learning or intensive in-person training at our modern facility."
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Master the art of protecting your capital with proven risk management strategies and techniques."
    },
    {
      icon: Award,
      title: "Certification",
      description: "Receive official certification upon completion and join our exclusive alumni network."
    },
    {
      icon: Target,
      title: "Practical Trading",
      description: "Apply your knowledge with real trading scenarios and live market analysis sessions."
    }
  ]

  const testimonials = [
    {
      name: "Amina Hassan",
      role: "Online Student",
      content: "AREWA Trading Academy transformed my understanding of cryptocurrency. I've made consistent profits since completing the program.",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Ibrahim Musa",
      role: "Physical Class Graduate",
      content: "The hands-on approach and expert mentorship helped me build a successful trading career. Highly recommended!",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Fatima Abdullahi",
      role: "Professional Trader",
      content: "Best investment I ever made. The knowledge and network I gained here continue to benefit me every day.",
      rating: 5,
      image: "/api/placeholder/60/60"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5560)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Navigation Header */}
      <nav className="absolute top-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Logo size="medium" showText={true} linkTo="/" textColor="text-neutral-800" />
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">About</a>
              <a href="#programs" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Programs</a>
              <a href="#testimonials" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Reviews</a>
              <a href="#contact" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Contact</a>
            </div>
            <div className="flex space-x-4">
              <Link 
                to="/login" 
                className="text-neutral-700 hover:text-primary-600 transition-colors font-medium px-4 py-2"
              >
                Login
              </Link>
              <Link 
                to="/enroll" 
                className="btn-arewa-primary shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            className={`absolute inset-0 bg-arewa-hero ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
          >
            <div className="container mx-auto px-6 h-full flex items-center">
              <div className="text-white max-w-3xl pt-16">
                <motion.h1
                  className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  className="text-xl md:text-2xl mb-8 leading-relaxed text-white/90"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {slide.subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    to="/enroll"
                    className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 flex items-center justify-center group"
                  >
                    {slide.cta}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </Link>
                  <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary-600 transition-all flex items-center justify-center group">
                    <Play className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                    Watch Demo
                  </button>
                </motion.div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute top-1/4 right-10 hidden lg:block">
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <TrendingUp className="text-white mb-2" size={32} />
                <p className="text-white font-semibold">95% Success Rate</p>
              </motion.div>
            </div>
            
            <div className="absolute bottom-1/4 right-1/4 hidden lg:block">
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <Users className="text-white mb-2" size={32} />
                <p className="text-white font-semibold">500+ Students</p>
              </motion.div>
            </div>
          </motion.div>
        ))}
        
        {/* Navigation */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
        >
          <ChevronRight size={24} />
        </button>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative -mt-16 z-10">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-primary-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="text-primary-600" size={32} />
                  </div>
                  <h3 className="text-4xl font-bold text-neutral-800 mb-2">{stat.number}</h3>
                  <p className="text-neutral-600 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold mb-6 text-neutral-800"
            >
              About AREWA Trading Academy
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed"
            >
              We are Northern Nigeria's premier cryptocurrency trading and investment academy, 
              providing world-class education in digital assets and blockchain technology with 
              a focus on practical, profitable trading strategies.
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center group"
            >
              <div className="bg-primary-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Target className="text-primary-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-neutral-800">Our Vision</h3>
              <p className="text-neutral-600 leading-relaxed">To be the leading crypto trading academy in Northern Nigeria, empowering individuals with financial literacy and trading expertise.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center group"
            >
              <div className="bg-accent-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="text-accent-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-neutral-800">Our Mission</h3>
              <p className="text-neutral-600 leading-relaxed">Empowering traders with profitable crypto investment strategies through comprehensive education, mentorship, and ongoing support.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center group"
            >
              <div className="bg-primary-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="text-primary-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-neutral-800">Our Programs</h3>
              <p className="text-neutral-600 leading-relaxed">Comprehensive training programs in crypto trading, risk management, and investment strategies for all skill levels.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="programs" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold mb-6 text-neutral-800"
            >
              Why Choose AREWA?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-neutral-600 max-w-3xl mx-auto"
            >
              Discover what makes us the preferred choice for cryptocurrency education in Nigeria
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card-arewa p-8 group hover:scale-105 transition-all duration-300"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-200 transition-colors">
                  <feature.icon className="text-primary-600" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-neutral-800">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold mb-6 text-neutral-800"
            >
              Student Success Stories
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-neutral-600 max-w-3xl mx-auto"
            >
              Hear from our successful graduates who are now profitable traders
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="card-arewa p-8"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-neutral-600 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-neutral-800">{testimonial.name}</h4>
                    <p className="text-neutral-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-arewa-gradient">
        <div className="container mx-auto px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6 text-white"
          >
            Ready to Start Your Trading Journey?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Join hundreds of successful traders who started their journey with AREWA Trading Academy
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/enroll"
              className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 flex items-center justify-center group"
            >
              Enroll Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary-600 transition-all"
            >
              Student Login
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-neutral-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Logo size="medium" showText={true} linkTo="/" textColor="text-white" className="mb-4" />
              <p className="text-neutral-400 leading-relaxed">
                Northern Nigeria's premier cryptocurrency trading and investment academy.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#programs" className="hover:text-white transition-colors">Programs</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Reviews</a></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Student Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Programs</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><Link to="/enroll" className="hover:text-white transition-colors">Online Trading Course</Link></li>
                <li><Link to="/enroll" className="hover:text-white transition-colors">Physical Classes</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Advanced Strategies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Risk Management</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-neutral-400">
                <li>📧 info@arewatrading.com</li>
                <li>📱 +234 xxx xxx xxxx</li>
                <li>📍 Kano, Nigeria</li>
                <li>🕒 Mon - Fri: 9AM - 6PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-8 text-center text-neutral-400">
            <p>&copy; 2026 AREWA Trading Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
