import { motion } from 'framer-motion';
import { PenTool, Hash, ArrowRight, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const englishProjects = [
    { id: 1, pages: 30, frontBack: 60, time: "3 Days (72 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 9,000/-", total: "Rs. 10,550/-" },
    { id: 2, pages: 45, frontBack: 90, time: "4 Days (96 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 12,000/-", total: "Rs. 13,550/-" },
    { id: 3, pages: 60, frontBack: 120, time: "6 Days (144 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 15,000/-", total: "Rs. 16,550/-" },
    { id: 4, pages: 90, frontBack: 180, time: "9 Days (216 Hours)", deposit: "Rs. 2100/-", payout: "Rs. 24,000/-", total: "Rs. 26,100/-" },
  ];

  const numberProjects = [
    { id: 1, pages: 40, frontBack: 80, time: "3 Days (72 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 12,000/-", total: "Rs. 13,550/-" },
    { id: 2, pages: 60, frontBack: 120, time: "5 Days (120 Hours)", deposit: "Rs. 1550/-", payout: "Rs. 16,000/-", total: "Rs. 17,550/-" },
    { id: 3, pages: 100, frontBack: 200, time: "9 Days (216 Hours)", deposit: "Rs. 2100/-", payout: "Rs. 22,000/-", total: "Rs. 24,100/-" },
  ];

  const ProjectCard = ({ title, icon: Icon, description, data, color }) => (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="bg-white rounded-[3rem] shadow-soft border border-slate-100 overflow-hidden mb-20 group hover:shadow-2xl transition-all"
    >
      <div className={`p-10 md:p-14 ${color === 'brand' ? 'bg-gradient-to-br from-brand-50 to-indigo-50' : 'bg-gradient-to-br from-indigo-50 to-blue-50'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">
          <div className="flex items-center gap-6">
            <div className={`p-5 rounded-3xl ${color === 'brand' ? 'bg-white text-brand-600' : 'bg-white text-indigo-600'} shadow-lg group-hover:rotate-6 transition-transform`}>
              <Icon size={36} />
            </div>
            <div>
              <h2 className="text-4xl font-bold font-display text-slate-950 mb-2">{title}</h2>
              <div className="flex items-center gap-2 text-slate-500 font-medium">
                <Sparkles size={16} className="text-amber-500" />
                <span>Verified High Yield Project</span>
              </div>
            </div>
          </div>
          <div className="bg-white/50 backdrop-blur px-6 py-3 rounded-full border border-white max-w-xs">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">Standard Rate</p>
            <p className="text-sm font-semibold text-slate-700">Highest Approval Tier Guaranteed</p>
          </div>
        </div>
        <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">{description}</p>
      </div>

      <div className="overflow-x-auto p-8 md:p-14">
        <table className="w-full min-w-[800px] border-separate border-spacing-y-4">
          <thead>
            <tr className="text-slate-400 text-xs font-bold uppercase tracking-widest text-left">
              <th className="pb-4 px-6">Work Volume</th>
              <th className="pb-4 px-6">Specification</th>
              <th className="pb-4 px-6">Timeline</th>
              <th className="pb-4 px-6">Security</th>
              <th className="pb-4 px-6">Net Payout</th>
              <th className="pb-4 px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <motion.tr 
                key={row.id}
                whileHover={{ scale: 1.01, backgroundColor: 'rgba(248, 250, 252, 0.8)' }}
                className="bg-slate-50/50 rounded-2xl overflow-hidden group/row"
              >
                <td className="py-6 px-6 font-bold text-slate-950 rounded-l-2xl border-y border-l border-slate-100">{row.pages} Pages</td>
                <td className="py-6 px-6 text-slate-500 font-medium border-y border-slate-100">{row.frontBack} Sides</td>
                <td className="py-6 px-6 text-slate-500 font-medium border-y border-slate-100 italic">{row.time}</td>
                <td className="py-6 px-6 font-bold text-slate-700 border-y border-slate-100">{row.deposit}</td>
                <td className="py-6 px-6 border-y border-slate-100">
                  <span className="bg-emerald-100 text-emerald-700 font-bold px-4 py-2 rounded-xl text-lg tracking-tight">
                    {row.payout}
                  </span>
                </td>
                <td className="py-6 px-6 text-right rounded-r-2xl border-y border-r border-slate-100">
                   <Link to="/apply" className="inline-flex items-center gap-2 font-bold text-brand-600 hover:text-brand-700 transition-colors">
                     Apply <ArrowRight size={16} />
                   </Link>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        
        <div className="mt-12 bg-slate-950 p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 text-center md:text-left">
             <h4 className="text-2xl font-bold font-display text-white mb-2">Ready to secure this project?</h4>
             <p className="text-brand-200 font-medium">All security deposits are fully refundable upon completion.</p>
          </div>
          <Link to="/apply" className="relative z-10 bg-white text-brand-950 hover:bg-brand-50 px-10 py-5 rounded-2xl font-black uppercase tracking-wider shadow-xl transition-all active:scale-95">
            Claim Project Slot
          </Link>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration: 1 }}>
            <span className="text-brand-600 font-bold uppercase tracking-[0.3em] text-xs block mb-4">Official Catalog</span>
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-8 text-slate-950">Active <span className="text-gradient">Work</span> Opportunities</h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 font-medium">
              Every project comes with step-by-step guidance and a supportive process to ensure your success. Select the tier that matches your goals.
            </p>
          </motion.div>
          
          <div className="flex items-center justify-center gap-8 py-6 border-y border-slate-200">
             <div className="flex items-center gap-2">
               <Star className="text-amber-400" size={18} fill="currentColor" />
               <span className="text-sm font-bold text-slate-700">Verified Earnings</span>
             </div>
             <div className="w-px h-6 bg-slate-200"></div>
             <div className="flex items-center gap-2">
               <Star className="text-amber-400" size={18} fill="currentColor" />
               <span className="text-sm font-bold text-slate-700">Full Guidance</span>
             </div>
          </div>
        </div>

        <ProjectCard
          title="English Writing"
          icon={PenTool}
          color="brand"
          description="A premium handwriting project focusing on transcribing English Language records into A4 layouts. This project is ideal for those who value precision and clear typography."
          data={englishProjects}
        />

        <ProjectCard
          title="Number Coding"
          icon={Hash}
          color="indigo"
          description="A systematic data entry project requiring sequential numeric coding on specialized project sheets. Fast-paced and rewarding for detail-oriented professionals."
          data={numberProjects}
        />

      </div>
    </div>
  );
};

export default Projects;
