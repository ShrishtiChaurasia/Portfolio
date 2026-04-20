import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, Book } from 'lucide-react';

const Apply = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Start Your <span className="text-brand-600">Journey</span></h1>
          <p className="text-lg text-slate-600">Fill out the application securely to receive your project materials and begin earning from home.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-soft border border-slate-100 overflow-hidden"
        >
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-2 bg-gradient-to-br from-brand-600 to-indigo-700 p-10 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold font-heading mb-4">Application Next Steps</h2>
                <p className="text-brand-100 text-sm leading-relaxed mb-8">
                  After submitting your request, our team will review your application. We will contact you for deposit collection and dispatch your project materials.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="bg-white/20 p-2 rounded-lg shrink-0"><User size={20} /></div>
                    <div>
                      <p className="font-semibold text-sm">Step 1</p>
                      <p className="text-brand-200 text-xs">Verify your personal details</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-white/20 p-2 rounded-lg shrink-0"><Book size={20} /></div>
                    <div>
                      <p className="font-semibold text-sm">Step 2</p>
                      <p className="text-brand-200 text-xs">Select your project type and timeframe</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-white/20 p-2 rounded-lg shrink-0"><Send size={20} /></div>
                    <div>
                      <p className="font-semibold text-sm">Step 3</p>
                      <p className="text-brand-200 text-xs">Confirm your address and courier delivery</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 p-10">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">First Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Last Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                    <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 text-slate-400" size={18} />
                    <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Interested Project Type</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-700 outline-none">
                    <option value="" disabled selected>Select a project</option>
                    <option value="english_writing">English Writing Project</option>
                    <option value="number_coding">Number Coding Project</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Delivery Address</label>
                  <textarea rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all resize-none" placeholder="Enter your full address for parcel delivery..."></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-500/30 transition-all active:scale-95">
                  Submit Application <Send size={18} />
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
