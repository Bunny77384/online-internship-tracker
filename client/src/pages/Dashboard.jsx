import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import StatsOverview from '../components/StatsOverview';
import { motion } from 'framer-motion';
import { Plus, Building, Calendar, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const { data } = await api.get('/internships');
      setInternships(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'text-yellow-400 bg-yellow-400/10';
      case 'Scheduled': return 'text-purple-400 bg-purple-400/10';
      case 'Shortlisted': return 'text-green-400 bg-green-400/10';
      case 'Rejected': return 'text-rose-400 bg-rose-400/10';
      case 'Completed': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Hello, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-slate-400">Here's what's happening with your applications today.</p>
        </div>
        <Link to="/internships/new" className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          <span>New Application</span>
        </Link>
      </div>

      {/* Stats */}
      <StatsOverview internships={internships} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Applications */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">Recent Applications</h2>
            <Link to="/internships" className="text-sm text-primary hover:text-secondary">View All</Link>
          </div>

          <div className="space-y-4">
            {loading ? (
              <p className="text-slate-400">Loading...</p>
            ) : internships.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                No applications yet. Start applying! 🚀
              </div>
            ) : (
              internships.slice(0, 5).map((intern) => (
                <motion.div 
                  key={intern._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/5 rounded-lg">
                      <Building size={20} className="text-slate-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{intern.company}</h3>
                      <p className="text-sm text-slate-400">{intern.role}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {intern.isGhost && (
                       <div className="flex items-center gap-1 text-xs text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full" title="No response for 30+ days">
                         <AlertTriangle size={12} /> Ghosted?
                       </div>
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(intern.status)}`}>
                      {intern.status}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* AI Insights & Motivation */}
        <div className="space-y-6">
           {/* Daily Motivation */}
           <div className="glass-card p-6 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border-primary/20">
             <h3 className="font-bold text-white mb-2">💡 Daily Insight</h3>
             <p className="text-slate-300 text-sm leading-relaxed">
               "Rejection is just redirection. Check out the <b>Skill Gap Roadmap</b> to improve your chances for the next big role!"
             </p>
           </div>

           {/* Upcoming Deadlines (Mock) */}
           <div className="glass-card p-6">
             <h3 className="font-bold text-white mb-4">Upcoming Deadlines</h3>
             <div className="space-y-3">
               {[1, 2].map((_, i) => (
                 <div key={i} className="flex items-center gap-3 text-sm">
                   <Calendar size={16} className="text-pink-500" />
                   <span className="text-slate-300">Google Summer of Code</span>
                   <span className="ml-auto text-slate-500 text-xs">2d left</span>
                 </div>
               ))}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
