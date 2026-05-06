import React, { useState, useEffect } from 'react';
import { saveProfessionalProfile, getProfessionalProfile } from '../../services/api';
import { useAuth } from '../../auth/useAuth.jsx';
import { Briefcase, Building, TrendingUp, DollarSign, MapPin, Calendar, Save, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProfessionalProfile() {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    current_job_role: '',
    job_domain: '',
    position_level: '',
    current_salary: '',
    years_of_experience: '',
    company: '',
    location: ''
  });

  useEffect(() => {
    if (auth.isAuthed) {
      loadProfile();
    }
  }, [auth.isAuthed]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await getProfessionalProfile();
      const profileData = response.data?.professional_profile || {};
      setProfile(prev => ({ ...prev, ...profileData }));
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await saveProfessionalProfile(profile);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save profile:', error);
      alert('Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const positionLevels = [
    'Intern', 'Entry Level', 'Junior', 'Mid-Level', 'Senior', 
    'Lead', 'Principal', 'Manager', 'Senior Manager', 'Director', 
    'VP', 'C-Level', 'Founder'
  ];

  const jobDomains = [
    'Computer Science & Technology', 'Engineering', 'Medical & Healthcare',
    'Business & Commerce', 'Science & Research', 'Arts & Design',
    'Education', 'Agriculture & Environmental', 'Psychology & Social Sciences',
    'Finance & Banking', 'Marketing & Sales', 'Operations & Supply Chain',
    'Human Resources', 'Legal', 'Consulting', 'Other'
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-saas-400">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Professional Profile</h2>
          <p className="text-saas-400 text-sm">Manage your career information and current position details.</p>
        </div>
        
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 rounded-lg font-medium text-white transition-all shadow-lg flex items-center gap-2 bg-primary hover:bg-primary-light disabled:opacity-50"
        >
          {saving ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Saving...
            </>
          ) : saved ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Profile
            </>
          )}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Current Position */}
        <div className="bg-saas-900 border border-saas-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-primary-light" />
            <h3 className="text-lg font-semibold text-white">Current Position</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-saas-300 mb-2">Job Role</label>
              <input
                type="text"
                value={profile.current_job_role}
                onChange={(e) => handleInputChange('current_job_role', e.target.value)}
                placeholder="e.g., Senior Software Engineer"
                className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 px-4 text-white placeholder-saas-500 focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-saas-300 mb-2">Job Domain</label>
              <select
                value={profile.job_domain}
                onChange={(e) => handleInputChange('job_domain', e.target.value)}
                className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 px-4 text-white focus:border-primary outline-none transition-colors"
              >
                <option value="">Select Domain</option>
                {jobDomains.map(domain => (
                  <option key={domain} value={domain}>{domain}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-saas-300 mb-2">Position Level</label>
              <select
                value={profile.position_level}
                onChange={(e) => handleInputChange('position_level', e.target.value)}
                className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 px-4 text-white focus:border-primary outline-none transition-colors"
              >
                <option value="">Select Level</option>
                {positionLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Company & Compensation */}
        <div className="bg-saas-900 border border-saas-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Building className="w-5 h-5 text-accent-light" />
            <h3 className="text-lg font-semibold text-white">Company & Compensation</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-saas-300 mb-2">Company</label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                placeholder="e.g., Google, Microsoft, Startup Inc."
                className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 px-4 text-white placeholder-saas-500 focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-saas-300 mb-2">Current Salary</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-saas-500" />
                <input
                  type="text"
                  value={profile.current_salary}
                  onChange={(e) => handleInputChange('current_salary', e.target.value)}
                  placeholder="e.g., $75,000 or ₹8,00,000"
                  className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 pl-10 pr-4 text-white placeholder-saas-500 focus:border-primary outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-saas-300 mb-2">Years of Experience</label>
              <input
                type="text"
                value={profile.years_of_experience}
                onChange={(e) => handleInputChange('years_of_experience', e.target.value)}
                placeholder="e.g., 3 years, 5+ years"
                className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 px-4 text-white placeholder-saas-500 focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-saas-900 border border-saas-800 rounded-xl p-6 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-white">Location</h3>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-saas-300 mb-2">Work Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="e.g., San Francisco, CA | Remote | Bangalore, India"
              className="w-full bg-saas-950 border border-saas-800 rounded-lg py-3 px-4 text-white placeholder-saas-500 focus:border-primary outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {saved && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4 flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-emerald-400 font-medium">Professional profile saved successfully!</span>
        </motion.div>
      )}
    </div>
  );
}