import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, Book, CheckCircle, Sparkles, MapPin } from 'lucide-react';

const Apply = () => {
  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, ease: 'circOut' } 
    }
  };

  const steps = [
    { title: "Verification", desc: "Our team validates your profile details.", icon: <User size={20} /> },
    { title: "Selection", desc: "Choose your preferred project tier.", icon: <Book size={20} /> },
    { title: "Dispatch", desc: "Materials are delivered to your door.", icon: <MapPin size={20} /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs tracking-widest uppercase mb-6 outline outline-1 outline-emerald-200">
              <Sparkles size={14} />
              <span>Priority Enrollment Open</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 text-slate-950">Start Your <span className="text-gradient">Journey</span></h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
              Join the thousands who have secured a stable source of income through our organized work-from-home projects.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="bg-white rounded-[4rem] shadow-soft border border-slate-100 overflow-hidden relative"
        >
          {/* Decorative Background Element */}
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-50 rounded-full blur-[100px] opacity-40 translate-x-1/4 translate-y-1/4"></div>
          
          <div className="grid lg:grid-cols-5 relative z-10">
            {/* Sidebar Information */}
            <div className="lg:col-span-2 bg-slate-950 p-12 lg:p-16 text-white flex flex-col justify-between overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl font-bold font-display mb-8">What to Expect?</h2>
                <p className="text-brand-200 font-medium mb-12 leading-relaxed">
                  We provide organized projects and step-by-step guidance to ensure you can start earning immediately.
                </p>
                
                <div className="space-y-10">
                  {steps.map((step, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (idx * 0.1) }}
                      className="flex gap-6 items-start group"
                    >
                      <div className="bg-white/10 p-3 rounded-2xl shrink-0 group-hover:bg-brand-600 transition-colors text-white shadow-lg">
                        {step.icon}
                      </div>
                      <div>
                        <p className="font-bold text-lg mb-1 leading-none">{step.title}</p>
                        <p className="text-slate-400 text-sm font-medium">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-20 pt-10 border-t border-white/10">
                 <div className="flex items-center gap-3">
                   <div className="bg-emerald-500 w-2 h-2 rounded-full animate-pulse"></div>
                   <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Accepting Applications</span>
                 </div>
              </div>
            </div>
            
            {/* Form Section */}
            <div className="lg:col-span-3 p-12 lg:p-16">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-800 tracking-tight">First Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900" placeholder="John" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-800 tracking-tight">Last Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-800 tracking-tight">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-6 top-[1.15rem] text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                    <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-800 tracking-tight">Phone Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-6 top-[1.15rem] text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                    <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-800 tracking-tight">Project Assignment</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 text-slate-900 font-medium appearance-none outline-none">
                    <option value="" disabled selected>Select a project tier</option>
                    <option value="english_writing">English Writing Project</option>
                    <option value="number_coding">Number Coding Project</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-800 tracking-tight">Dispatch Address</label>
                  <textarea rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 resize-none" placeholder="Full address for materials delivery..."></textarea>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <div className="bg-brand-50 p-2 rounded-lg">
                    <CheckCircle className="text-brand-600" size={20} />
                  </div>
                  <p className="text-xs text-slate-500 font-medium">I understand that a security deposit is required to secure project materials.</p>
                </div>

                <button type="submit" className="w-full bg-brand-600 text-white font-black uppercase tracking-widest py-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/40 transition-all active:scale-[0.98] mt-4">
                  Send Application <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Apply;
