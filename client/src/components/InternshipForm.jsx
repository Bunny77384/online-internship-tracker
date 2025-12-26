import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Calendar, Building, Briefcase } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const InternshipForm = ({ isOpen, onClose, internship = null, onRefresh }) => {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    type: 'Remote',
    notes: '',
    applicationLink: ''
  });

  useEffect(() => {
    if (internship) {
      setFormData({
        company: internship.company,
        role: internship.role,
        status: internship.status,
        type: internship.type || 'Remote',
        notes: internship.notes || '',
        applicationLink: internship.applicationLink || ''
      });
    } else {
      setFormData({
        company: '',
        role: '',
        status: 'Applied',
        type: 'Remote',
        notes: '',
        applicationLink: ''
      });
    }
  }, [internship, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (internship) {
        await api.put(`/internships/${internship._id}`, formData);
        toast.success('Updated successfully!');
      } else {
        await api.post('/internships', formData);
        toast.success('Added successfully!');
      }
      onRefresh();
      onClose();
    } catch (error) {
      toast.error('Something went wrong.');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg glass-card border-white/20 p-6 relative"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
            <X size={24} />
          </button>
          
          <h2 className="text-2xl font-bold text-white mb-6">
            {internship ? 'Edit Application' : 'New Application'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Company</label>
              <div className="flex items-center gap-2 bg-dark/50 border border-slate-600 rounded-lg px-3 py-2">
                <Building size={16} className="text-slate-400" />
                <input
                  type="text"
                  required
                  className="bg-transparent flex-1 text-white focus:outline-none"
                  placeholder="e.g. Google"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">Role</label>
              <div className="flex items-center gap-2 bg-dark/50 border border-slate-600 rounded-lg px-3 py-2">
                <Briefcase size={16} className="text-slate-400" />
                <input
                  type="text"
                  required
                  className="bg-transparent flex-1 text-white focus:outline-none"
                  placeholder="e.g. Frontend Intern"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm text-slate-400 mb-1">Status</label>
                <select 
                  className="w-full bg-dark/50 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Applied">Applied</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-1">Type</label>
                <select 
                  className="w-full bg-dark/50 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option value="Remote">Remote</option>
                  <option value="Onsite">Onsite</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>

             <div>
              <label className="block text-sm text-slate-400 mb-1">Link (Optional)</label>
              <input
                type="url"
                className="w-full bg-dark/50 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none"
                placeholder="https://..."
                value={formData.applicationLink}
                onChange={(e) => setFormData({...formData, applicationLink: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">Notes</label>
              <textarea
                className="w-full bg-dark/50 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none h-24"
                placeholder="Interview details, deadlines, etc."
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 flex items-center gap-2"
              >
                <Save size={18} />
                Save Application
              </button>
            </div>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default InternshipForm;
