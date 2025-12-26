import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, FileText, Upload, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../utils/api';

const Profile = () => {
  const { user } = useAuth();
  const [analyzing, setAnalyzing] = useState(false);
  const [resumeData, setResumeData] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAnalyzing(true);
      // Simulate API call for resume parsing
      const formData = new FormData();
      formData.append('resume', file);

      api.post('/ai/analyze-resume', formData)
        .then(({ data }) => {
            setResumeData(data);
            toast.success('Resume analyzed successfully!');
        })
        .catch(() => {
            toast.error('Simulation failed');
        })
        .finally(() => {
            setAnalyzing(false);
        });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* User Info */}
        <div className="glass-card p-6 h-fit">
          <div className="flex items-center gap-4 mb-6">
             <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-3xl font-bold text-white">
                {user?.name?.[0]?.toUpperCase()}
             </div>
             <div>
               <h2 className="text-xl font-bold text-white">{user?.name}</h2>
               <p className="text-slate-400">Student</p>
             </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
               <Mail className="text-slate-400" />
               <span className="text-slate-200">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
               <User className="text-slate-400" />
               <span className="text-slate-200">Account ID: {user?._id?.substring(0, 10)}...</span>
            </div>
          </div>
        </div>

        {/* Resume Section */}
        <div className="glass-card p-6">
           <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
             <FileText className="text-primary" />
             Resume & Skills
           </h2>
           
           <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer relative group">
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
              />
              <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-primary">
                {analyzing ? (
                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                ) : (
                   <Upload size={32} />
                )}
                <span className="font-medium">
                  {analyzing ? 'Analyzing with AI...' : 'Drop your resume here to analyze'}
                </span>
                <span className="text-xs text-slate-500">PDF or DOCX</span>
              </div>
           </div>

           {resumeData && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="mt-6 space-y-4"
             >
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                   <div className="flex items-center gap-2 text-green-400 mb-2">
                     <CheckCircle size={18} />
                     <span className="font-bold">Strength Rating: {resumeData.rating}</span>
                   </div>
                   <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${resumeData.formatScore}%` }}></div>
                   </div>
                </div>

                <div>
                   <h3 className="text-slate-300 text-sm font-bold mb-2">Detected Skills</h3>
                   <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map(skill => (
                        <span key={skill} className="px-2 py-1 bg-white/10 rounded text-xs text-slate-300">
                          {skill}
                        </span>
                      ))}
                   </div>
                </div>

                 <div>
                   <h3 className="text-slate-300 text-sm font-bold mb-2">Missing Skills (Recommended)</h3>
                   <div className="flex flex-wrap gap-2">
                      {resumeData.missingSkills.map(skill => (
                        <span key={skill} className="px-2 py-1 bg-red-400/10 text-red-400 border border-red-400/20 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                   </div>
                </div>

             </motion.div>
           )}
        </div>

      </div>
    </div>
  );
};

export default Profile;
