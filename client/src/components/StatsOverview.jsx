import { motion } from 'framer-motion';
import { Briefcase, CheckCircle, XCircle, Clock } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 flex flex-col items-start hover:bg-white/5 transition-colors"
  >
    <div className={`p-3 rounded-xl ${color} bg-opacity-20 mb-4`}>
      <Icon size={24} className={`${color.replace('bg-', 'text-')}`} />
    </div>
    <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
    <p className="text-slate-400 text-sm font-medium">{label}</p>
  </motion.div>
);

const StatsOverview = ({ internships }) => {
  const total = internships.length;
  const applied = internships.filter(i => i.status === 'Applied').length;
  const interviews = internships.filter(i => i.status === 'Scheduled').length;
  const offers = internships.filter(i => i.status === 'Shortlisted' || i.status === 'Completed').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard 
        label="Total Applications" 
        value={total} 
        icon={Briefcase} 
        color="bg-blue-500" 
        delay={0}
      />
      <StatCard 
        label="Active Applications" 
        value={applied} 
        icon={Clock} 
        color="bg-yellow-500" 
        delay={0.1}
      />
      <StatCard 
        label="Interviews Scheduled" 
        value={interviews} 
        icon={CheckCircle} 
        color="bg-purple-500" 
        delay={0.2}
      />
      <StatCard 
        label="Offers Received" 
        value={offers} 
        icon={CheckCircle} 
        color="bg-green-500" 
        delay={0.3}
      />
    </div>
  );
};

export default StatsOverview;
