import { motion } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle, FileText, Ban } from 'lucide-react';

const Rules = () => {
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
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Rules & <span className="text-brand-600">Guidelines</span></h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Strict adherence to the formatting and submission rules ensures your project is approved and you receive your payout without delay.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Writing Rules */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                <FileText size={24} />
              </div>
              <h2 className="text-2xl font-bold font-heading">Paper Writing Rules</h2>
            </div>
            <ul className="space-y-4">
              {writingRules.map((rule, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <CheckCircle className="text-indigo-500 shrink-0 mt-0.5" size={18} />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Submission and Strict Policies */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                <div className="p-2 bg-brand-100 text-brand-600 rounded-lg">
                  <Info size={24} />
                </div>
                <h2 className="text-2xl font-bold font-heading">Submission Rules</h2>
              </div>
              <ul className="space-y-4">
                {submissionRules.map((rule, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-2"></div>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-rose-50 p-8 rounded-3xl border border-rose-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <Ban className="text-rose-600" size={24} />
                <h2 className="text-xl font-bold font-heading text-rose-900">Strict Non-Refund Policy</h2>
              </div>
              <p className="text-rose-800 leading-relaxed font-medium">
                If the project is cancelled, submitted late, incomplete, or contains many mistakes, the SECURITY DEPOSIT WILL NOT BE REFUNDABLE. No second chance and no payment will be allowed.
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Rules;
