import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, ArrowRight, CheckCircle2, ShieldCheck, Clock, IndianRupee } from 'lucide-react';

const Home = () => {
  const animations = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-200/50 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-200/40 rounded-full blur-3xl opacity-50 -translate-x-1/3 translate-y-1/4"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...animations}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 text-brand-700 font-medium text-sm mb-6 border border-brand-200">
              <Briefcase size={16} />
              <span>Over 50,000 Projects Delivered</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold font-heading leading-tight mb-6">
              Make Earning <span className="text-gradient">Easier</span> From Home
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
              Whether you are a student, homemaker, freelancer, or someone looking for additional income, PE Solutions provides organized projects, step-by-step guidance, and a supportive process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/projects" className="inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-500/30 transition-all active:scale-95 text-lg">
                View Projects <ArrowRight size={20} />
              </Link>
              <Link to="/rules" className="inline-flex items-center justify-center bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 hover:border-brand-300 transition-all text-lg">
                Read Rules
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-3xl transform rotate-3 scale-105 blur-xl opacity-20"></div>
            <img 
              src="/pe_office.png" 
              alt="Professional Workspace" 
              className="relative w-full max-w-lg mx-auto rounded-3xl shadow-2xl border border-white/20 object-cover aspect-[4/3]"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"; // Fallback image
              }}
            />
            
            {/* Floating stats card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
            >
              <div className="bg-green-100 w-12 h-12 flex items-center justify-center rounded-full text-green-600">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Projects Done</p>
                <p className="text-2xl font-bold font-heading">50,000+</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section / Why Choose Us */}
      <section className="py-24 bg-white border-y border-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Why Choose Us?</h2>
            <p className="text-slate-600 text-lg">We have created a stable source of income for thousands by making work from home opportunities simple and accessible.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:bg-slate-100/50 transition-colors">
              <div className="bg-brand-100 text-brand-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Secure & Reliable</h3>
              <p className="text-slate-600 leading-relaxed">Security deposits ensure responsible, timely submissions. Fully refundable upon successful project completion along with your payout.</p>
            </div>
            
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:bg-slate-100/50 transition-colors">
              <div className="bg-indigo-100 text-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Flexible Timelines</h3>
              <p className="text-slate-600 leading-relaxed">From 3-day tasks to 9-day commitments, choose the workload that fits your schedule. Clear deadlines keep you on track.</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:bg-slate-100/50 transition-colors">
              <div className="bg-emerald-100 text-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <IndianRupee size={32} />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Great Payouts</h3>
              <p className="text-slate-600 leading-relaxed">Earn up to Rs. 24,000 based on the project scale. Get paid immediately once your submitted work passes the quality check.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-brand-950 rounded-[3rem] p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-900 to-brand-800"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">Ready to generate stable income?</h2>
              <p className="text-brand-200 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
                Join our network today. Review our project types and rules to get started. No complex skills needed—just dedication.
              </p>
              <Link to="/apply" className="inline-block bg-white text-brand-900 px-10 py-4 rounded-xl font-bold hover:bg-brand-50 hover:scale-105 transition-all text-lg shadow-xl shadow-brand-900/50">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
