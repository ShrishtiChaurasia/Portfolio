import { motion } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle, FileText, Ban, Minus, Gavel } from 'lucide-react';

const Rules = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  const writingRules = [
    "Over Writing / Cutting / Joint Letter / Spelling Mistake is not Allowed.",
    "Use of Whitener / Eraser / Staple / Pencil & Blade is not Allowed (Use only Blue ball pen).",
    "Writing should be only in Total Capital or Total Small Letters as per directed.",
    "Only One handwriting is Allowed. (Double handwriting not allowed; project will not be accepted).",
    "Numbers should not go outside the brackets in Number Coding Projects.",
    "Text Book Numbers should be mentioned on the writing Pages.",
    "Every book page content should start with a new A4 sheet paper.",
    "Margin Border should be (Back To Back) on both sides of Paper with a margin of 1 cm approx.",
    "Write all the Content of Book Page (Title, Page no. Chapter No. Etc) Inside the Border lines.",
    "Do not touch the border line with any alphabet while writing; touching the border will be considered a mistake."
  ];

  const submissionRules = [
    "Once you receive the parcel, please count the Pages & Sheets immediately.",
    "Same Day Courier the Project to the Company Address.",
    "Courier charges must be paid by the candidate. Upon reaching the company and being checked, payment will be made immediately.",
    "Payments Timing after 6 PM. (After completion, you must make a PDF of your work from start to end; 1-hour extra time is given for PDFs).",
    "If your A4 sheet paper finishes, you have to add from your side."
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-24 relative">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700 font-bold text-xs tracking-tighter uppercase mb-6 border border-rose-200">
              <Gavel size={14} />
              <span>Standard Compliance Protocol</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-8 text-slate-950">Rules & <span className="text-gradient">Guidelines</span></h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
              To maintain the integrity of our projects and ensure timely payouts, all candidates must follow these strict operational guidelines.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Writing Rules - Spans 2 columns */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white p-12 rounded-[3.5rem] shadow-soft border border-slate-100"
          >
            <div className="flex items-center gap-6 mb-12">
              <div className="p-4 bg-indigo-600 text-white rounded-3xl shadow-xl shadow-indigo-500/20">
                <FileText size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold font-display text-slate-950">Paper Writing Rules</h2>
                <p className="text-slate-400 font-medium">Standards for script accuracy and formatting</p>
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
              {writingRules.map((rule, idx) => (
                <motion.div key={idx} variants={itemVariants} className="flex gap-4 group">
                  <div className="mt-1.5 shrink-0 w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Minus size={12} />
                  </div>
                  <span className="text-slate-600 font-medium leading-relaxed group-hover:text-slate-900 transition-colors">{rule}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Submission and Strict Policies */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[3rem] shadow-soft border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-brand-100 text-brand-600 rounded-2xl">
                  <Info size={24} />
                </div>
                <h2 className="text-2xl font-bold font-display text-slate-950">Submission</h2>
              </div>
              <ul className="space-y-6">
                {submissionRules.map((rule, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="bg-brand-500 w-1.5 h-1.5 rounded-full shrink-0 mt-2.5"></div>
                    <span className="text-slate-600 font-medium text-sm leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-rose-50 p-10 rounded-[3rem] border border-rose-200 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-rose-600 text-white p-2 rounded-xl">
                    <Ban size={24} />
                  </div>
                  <h2 className="text-2xl font-bold font-display text-rose-950">Critical Policy</h2>
                </div>
                <p className="text-rose-800 leading-relaxed font-bold text-lg mb-4">
                  STRICT NON-REFUNDABLE TERMS
                </p>
                <p className="text-rose-700/80 leading-relaxed font-medium text-sm">
                   Any late submissions, cancellations, or projects with excessive mistakes will result in forfeiture of the security deposit. We do not offer second chances or partial payments for non-compliant work.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Call to Action Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center bg-slate-950 p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden"
        >
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/50 to-transparent"></div>
           <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Ready to comply?</h2>
              <p className="text-indigo-200 mb-10 font-medium">Once you understand the rules, we can begin the material dispatch process. Your journey to stable income starts with professional discipline.</p>
              <div className="flex items-center justify-center gap-4">
                <CheckCircle className="text-emerald-400" />
                <span className="text-lg font-bold">I have read and agree to all rules.</span>
              </div>
           </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Rules;
