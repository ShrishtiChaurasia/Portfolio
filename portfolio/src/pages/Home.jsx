import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Briefcase, ArrowRight, CheckCircle2, ShieldCheck, 
  Clock, IndianRupee, Star, Sparkles, Target, Zap 
} from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const benefits = [
    {
      title: "Organized Projects",
      desc: "Clear, structured tasks that allow you to focus purely on quality delivery.",
      icon: <Target className="text-brand-600" size={24} />,
      gradient: "from-blue-50 to-indigo-50"
    },
    {
      title: "Step-by-Step Guidance",
      desc: "We provide detailed manuals and instructions so you are never left guessing.",
      icon: <Sparkles className="text-amber-600" size={24} />,
      gradient: "from-amber-50 to-orange-50"
    },
    {
      title: "Supportive Process",
      desc: "Our team ensures a smooth workflow, helping you get started and succeed quickly.",
      icon: <Zap className="text-emerald-600" size={24} />,
      gradient: "from-emerald-50 to-teal-50"
    },
    {
      title: "Stable Income Source",
      desc: "Reliable payouts and predictable workloads to help you build financial security.",
      icon: <IndianRupee className="text-indigo-600" size={24} />,
      gradient: "from-indigo-50 to-brand-50"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-200/30 rounded-full blur-[120px] opacity-60 translate-x-1/4 -translate-y-1/3 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-[120px] opacity-60 -translate-x-1/4 translate-y-1/3"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600 text-white font-medium text-xs tracking-widest uppercase mb-6 shadow-lg shadow-brand-500/20">
              <Star size={14} fill="currentColor" />
              <span>Enterprise Excellence</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl lg:text-8xl font-bold font-display leading-[1.1] mb-8 text-slate-950">
              Your Path to <span className="text-gradient">Stable</span> Earnings
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
              Join 50,000+ others who have transformed their spare time into a steady income stream through our professionally organized projects.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5">
              <Link to="/projects" className="group relative inline-flex items-center justify-center gap-3 bg-brand-950 text-white px-10 py-5 rounded-2xl font-bold hover:shadow-[0_20px_50px_rgba(37,99,235,0.3)] transition-all active:scale-95 text-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative z-10">Start Earning Now</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={22} />
              </Link>
              <Link to="/rules" className="inline-flex items-center justify-center bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-2xl font-bold hover:bg-slate-50 hover:border-brand-300 transition-all text-lg shadow-soft">
                View Guidelines
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: 'circOut' }}
            className="relative lg:ml-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-[3rem] transform rotate-6 scale-105 blur-2xl opacity-10"></div>
            <div className="relative p-3 bg-white rounded-[3.5rem] shadow-2xl border border-slate-100">
              <img 
                src="/pe_office.png" 
                alt="Professional Workspace" 
                className="relative w-full max-w-lg mx-auto rounded-[3rem] object-cover aspect-[4/5]"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              
              {/* Floating Success HUD */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-10 -right-10 glass-effect p-6 rounded-3xl border border-white/50 flex items-center gap-4 animate-float"
              >
                <div className="bg-brand-600 w-12 h-12 flex items-center justify-center rounded-2xl text-white shadow-lg">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs text-brand-900 font-bold uppercase tracking-wider">Total Success</p>
                  <p className="text-2xl font-black font-display text-brand-950">50K+</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The PE Advantage Section (FROM PDF BENEFITS) */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold font-display mb-8 text-slate-950">
                The <span className="text-brand-600 underline decoration-indigo-200 underline-offset-8">PE Solution</span> Advantage
              </h2>
              <p className="text-lg text-slate-500 mb-12 leading-relaxed">
                Everything we do is designed to make work-from-home opportunities easy to understand and convenient to complete.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    className={`p-6 rounded-3xl bg-gradient-to-br ${benefit.gradient} border border-white transition-all`}
                  >
                    <div className="bg-white p-3 rounded-2xl shadow-sm w-fit mb-4">
                      {benefit.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 truncate">{benefit.title}</h3>
                    <p className="text-sm text-slate-600 leading-snug">{benefit.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 shadow-inner relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-100 rounded-full blur-3xl opacity-50"></div>
                <blockquote className="relative z-10">
                  <p className="text-2xl font-serif italic text-slate-700 leading-relaxed mb-8">
                    "Our goal is to make earnings easier for everyone. From students to homemakers, we provide the projects and guidance to create your stable income source."
                  </p>
                  <footer className="flex items-center gap-4">
                    <div className="w-12 h-1 bg-brand-600 rounded-full"></div>
                    <span className="font-bold uppercase tracking-widest text-slate-900">PE Solutions Vision</span>
                  </footer>
                </blockquote>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section with Scroll Animation */}
      <section className="py-24 bg-brand-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center text-white">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-6xl font-black font-display mb-2">50,000</p>
              <p className="text-brand-100 font-bold uppercase tracking-widest text-sm">Projects Delivered</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <p className="text-6xl font-black font-display mb-2">100%</p>
              <p className="text-brand-100 font-bold uppercase tracking-widest text-sm">Supportive Guidance</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <p className="text-6xl font-black font-display mb-2">Instant</p>
              <p className="text-brand-100 font-bold uppercase tracking-widest text-sm">Payout Access</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Start Sections */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Designed for Professionals</h2>
            <p className="text-lg text-slate-500">We prioritize visual excellence, smooth gradients, and stunning interaction to give you the best working environment.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
               whileHover={{ y: -10 }}
               className="bg-white p-10 rounded-[3rem] shadow-soft border border-white hover:border-brand-200 transition-all group"
            >
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4">Secure Infrastructure</h3>
              <p className="text-slate-500 leading-relaxed mb-8">Your security deposit is 100% safe and refundable. We value your commitment and ensure your hard work is rewarded.</p>
              <Link to="/apply" className="font-bold text-brand-600 flex items-center gap-2 group-hover:gap-4 transition-all">
                Become a Member <ArrowRight size={20} />
              </Link>
            </motion.div>
            
            <motion.div 
               whileHover={{ y: -10 }}
               className="bg-brand-950 p-10 rounded-[3rem] shadow-2xl text-white group"
            >
              <div className="bg-white/10 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4 text-white">Full Flexibility</h3>
              <p className="text-brand-200 leading-relaxed mb-8">Work when you want. Our project timelines are built around your life, not the other way around.</p>
              <Link to="/projects" className="font-bold text-white flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore Projects <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
