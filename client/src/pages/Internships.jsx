import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, MoreVertical, Trash2, Edit2, ExternalLink } from 'lucide-react';
import api from '../utils/api';
import InternshipForm from '../components/InternshipForm';
import toast from 'react-hot-toast';

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/internships');
      setInternships(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Are you sure you want to delete this application?')) return;
    try {
      await api.delete(`/internships/${id}`);
      setInternships(prev => prev.filter(i => i._id !== id));
      toast.success('Deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const handleEdit = (internship) => {
    setSelectedInternship(internship);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
     setSelectedInternship(null);
     setIsModalOpen(true);
  };

  const filteredInternships = internships.filter(item => {
    const matchesFilter = filter === 'All' || item.status === filter;
    const matchesSearch = item.company.toLowerCase().includes(search.toLowerCase()) || 
                          item.role.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Scheduled': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      case 'Shortlisted': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Rejected': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'Completed': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Applications</h1>
          <p className="text-slate-400">Track and manage your internship journey.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          New Application
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search company or role..."
            className="w-full bg-dark/50 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'Applied', 'Scheduled', 'Shortlisted', 'Rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filter === status 
                  ? 'bg-primary text-white' 
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading applications...</div>
      ) : filteredInternships.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <p className="text-slate-400 text-lg mb-4">No applications found.</p>
          <button onClick={handleCreate} className="text-primary hover:text-secondary font-medium">Add your first one!</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((intern) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={intern._id}
              className="glass-card p-6 relative group hover:border-primary/30 transition-all hover:shadow-primary/10 hover:shadow-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white/5 rounded-xl">
                  <Building size={24} className="text-slate-200" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(intern.status)}`}>
                  {intern.status}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{intern.company}</h3>
              <p className="text-slate-400 mb-4">{intern.role}</p>

              <div className="space-y-2 text-sm text-slate-500 mb-6">
                 <div className="flex justify-between">
                   <span>Type:</span>
                   <span className="text-slate-300">{intern.type}</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Applied:</span>
                   <span className="text-slate-300">{new Date(intern.appliedDate).toLocaleDateString()}</span>
                 </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                 {intern.applicationLink && (
                   <a href={intern.applicationLink} target="_blank" rel="noreferrer" className="text-primary hover:text-secondary p-2">
                     <ExternalLink size={18} />
                   </a>
                 )}
                 <div className="flex gap-2 ml-auto">
                   <button onClick={() => handleEdit(intern)} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white">
                     <Edit2 size={18} />
                   </button>
                   <button onClick={() => handleDelete(intern._id)} className="p-2 hover:bg-rose-500/10 rounded-lg text-slate-400 hover:text-rose-400">
                     <Trash2 size={18} />
                   </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <InternshipForm 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          internship={selectedInternship}
          onRefresh={fetchInternships}
        />
      )}
    </div>
  );
};

export default Internships;
