import { motion } from 'framer-motion';
import { PenTool, Hash, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const englishProjects = [
    { pages: 30, frontBack: 60, time: "3 Days (72 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 9,000/-", total: "Rs. 10,550/-" },
    { pages: 45, frontBack: 90, time: "4 Days (96 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 12,000/-", total: "Rs. 13,550/-" },
    { pages: 60, frontBack: 120, time: "6 Days (144 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 15,000/-", total: "Rs. 16,550/-" },
    { pages: 90, frontBack: 180, time: "9 Days (216 Hours)", deposit: "Rs. 2100/-", payout: "Rs. 24,000/-", total: "Rs. 26,100/-" },
  ];

  const numberProjects = [
    { pages: 40, frontBack: 80, time: "3 Days (72 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 12,000/-", total: "Rs. 13,550/-" },
    { pages: 60, frontBack: 120, time: "5 Days (120 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 16,000/-", total: "Rs. 17,550/-" },
    { pages: 100, frontBack: 200, time: "9 Days (216 Hours)", deposit: "Rs. 2100/-", payout: "Rs. 22,000/-", total: "Rs. 24,100/-" },
  ];

  const ProjectTable = ({ title, icon: Icon, description, data, color }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden mb-16"
    >
      <div className={`p-8 md:p-10 ${color === 'brand' ? 'bg-brand-50/50' : 'bg-indigo-50/50'}`}>
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-3 rounded-xl ${color === 'brand' ? 'bg-brand-100 text-brand-600' : 'bg-indigo-100 text-indigo-600'}`}>
            <Icon size={28} />
          </div>
          <h2 className="text-3xl font-bold font-heading">{title}</h2>
        </div>
        <p className="text-slate-600 leading-relaxed max-w-3xl">{description}</p>
      </div>

      <div className="overflow-x-auto p-8 md:p-10 border-t border-slate-100">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b-2 border-slate-100">
              <th className="py-4 px-4 text-left font-semibold text-slate-700">Project Pages</th>
              <th className="py-4 px-4 text-left font-semibold text-slate-700">Front & Back</th>
              <th className="py-4 px-4 text-left font-semibold text-slate-700">Time</th>
              <th className="py-4 px-4 text-left font-semibold text-slate-700">Security Deposit</th>
              <th className="py-4 px-4 text-left font-semibold text-slate-700">Payout</th>
              <th className="py-4 px-4 text-left font-semibold text-brand-600">Total Valid Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                <td className="py-5 px-4 font-medium text-slate-900">{row.pages} Pages</td>
                <td className="py-5 px-4 text-slate-600">{row.frontBack}</td>
                <td className="py-5 px-4 text-slate-600">{row.time}</td>
                <td className="py-5 px-4 font-medium text-slate-700 bg-slate-50/50">{row.deposit}</td>
                <td className="py-5 px-4 font-medium text-emerald-600">{row.payout}</td>
                <td className="py-5 px-4 font-bold text-brand-700 bg-brand-50/30">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="px-8 md:px-10 pb-8 md:pb-10 pt-4 flex justify-end">
        <Link to="/apply" className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-colors ${color === 'brand' ? 'bg-brand-600 hover:bg-brand-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
          Apply for this project <ArrowRight size={18} />
        </Link>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Choose Your <span className="text-brand-600">Project</span></h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            We offer two distinct types of projects: English Writing and Number Coding. Determine which format suits your skills and timeline best.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-left rounded-r-lg max-w-2xl mx-auto">
            <p className="text-sm text-yellow-800">
              <strong className="font-semibold block mb-1">Important Note:</strong>
              The Security Deposit is taken to ensure your timely and responsible submission. It is fully refundable after project completion along with the payout.
            </p>
          </div>
        </div>

        <ProjectTable
          title="English Writing Projects"
          icon={PenTool}
          color="brand"
          description="Write the projects of English Language from the project book provided to you into the A4 sheet. Follow the instructions given along with it and submit within the deadline."
          data={englishProjects}
        />

        <ProjectTable
          title="Number Coding Projects"
          icon={Hash}
          color="indigo"
          description="Write the Number Coding projects in the sequential way provided to you on the sheets provided. Follow the instructions given along with it and submit within the deadline."
          data={numberProjects}
        />

      </div>
    </div>
  );
};

export default Projects;
