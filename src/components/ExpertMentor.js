import React, { useState } from 'react';
import { Users, Star, MessageCircle, Calendar, ChevronRight, X, Filter, Search } from 'lucide-react';

const ExpertMentor = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('find');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock expert data
  const experts = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Senior Product Manager at Google',
      experience: '8+ years',
      expertise: ['Product Strategy', 'User Research', 'Agile', 'Data Analysis'],
      rating: 4.9,
      sessions: 156,
      price: '$80/hour',
      avatar: '👩‍💼',
      background: 'Led product launches reaching 100M+ users. Former PM at Facebook and Spotify.',
      careerPath: [
        { role: 'Associate PM', company: 'Facebook', years: '2015-2017' },
        { role: 'Product Manager', company: 'Spotify', years: '2017-2020' },
        { role: 'Senior PM', company: 'Google', years: '2020-Present' }
      ]
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      title: 'Engineering Manager at Netflix',
      experience: '10+ years',
      expertise: ['System Design', 'Team Leadership', 'Microservices', 'Cloud Architecture'],
      rating: 4.8,
      sessions: 203,
      price: '$100/hour',
      avatar: '👨‍💻',
      background: 'Built scalable systems handling millions of concurrent users. Expert in distributed systems.',
      careerPath: [
        { role: 'Software Engineer', company: 'Amazon', years: '2013-2016' },
        { role: 'Senior Engineer', company: 'Uber', years: '2016-2019' },
        { role: 'Engineering Manager', company: 'Netflix', years: '2019-Present' }
      ]
    },
    {
      id: 3,
      name: 'Dr. Emily Watson',
      title: 'Principal Data Scientist at Microsoft',
      experience: '12+ years',
      expertise: ['Machine Learning', 'Data Science', 'AI Strategy', 'Research'],
      rating: 4.9,
      sessions: 89,
      price: '$120/hour',
      avatar: '👩‍🔬',
      background: 'PhD in Computer Science. Published 40+ papers. Led AI initiatives at Fortune 500 companies.',
      careerPath: [
        { role: 'Research Scientist', company: 'IBM Research', years: '2012-2015' },
        { role: 'Senior Data Scientist', company: 'Tesla', years: '2015-2018' },
        { role: 'Principal Data Scientist', company: 'Microsoft', years: '2018-Present' }
      ]
    },
    {
      id: 4,
      name: 'Alex Kim',
      title: 'UX Design Director at Airbnb',
      experience: '9+ years',
      expertise: ['UX Design', 'Design Systems', 'User Research', 'Creative Leadership'],
      rating: 4.7,
      sessions: 134,
      price: '$90/hour',
      avatar: '🎨',
      background: 'Award-winning designer. Led design for products used by millions. Mentor at design bootcamps.',
      careerPath: [
        { role: 'UI/UX Designer', company: 'Dropbox', years: '2015-2017' },
        { role: 'Senior Designer', company: 'Pinterest', years: '2017-2020' },
        { role: 'Design Director', company: 'Airbnb', years: '2020-Present' }
      ]
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Experts' },
    { value: 'product', label: 'Product Management' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'design', label: 'Design' },
    { value: 'data', label: 'Data Science' }
  ];

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.expertise.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'product' && expert.expertise.includes('Product Strategy')) ||
                         (selectedFilter === 'engineering' && expert.expertise.includes('System Design')) ||
                         (selectedFilter === 'design' && expert.expertise.includes('UX Design')) ||
                         (selectedFilter === 'data' && expert.expertise.includes('Machine Learning'));
    
    return matchesSearch && matchesFilter;
  });

  const ExpertCard = ({ expert }) => (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all group">
      <div className="flex items-start gap-4 mb-4">
        <div className="text-4xl">{expert.avatar}</div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-1">{expert.name}</h3>
          <p className="text-purple-300 text-sm mb-2">{expert.title}</p>
          <div className="flex items-center gap-4 text-sm text-purple-400">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{expert.rating}</span>
            </div>
            <span>{expert.sessions} sessions</span>
            <span className="text-green-400 font-semibold">{expert.price}</span>
          </div>
        </div>
      </div>

      <p className="text-purple-200 text-sm mb-4">{expert.background}</p>

      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {expert.expertise.slice(0, 3).map((skill, idx) => (
            <span key={idx} className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">
              {skill}
            </span>
          ))}
          {expert.expertise.length > 3 && (
            <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">
              +{expert.expertise.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl font-semibold text-white transition-all hover:scale-105">
          <Calendar className="w-4 h-4" />
          <span>Book Session</span>
        </button>
        <button 
          onClick={() => setActiveTab('career-path')}
          className="px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-white transition-all border border-white/20"
        >
          View Path
        </button>
      </div>
    </div>
  );

  const CareerPath = ({ expert }) => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="text-4xl">{expert.avatar}</div>
        <div>
          <h3 className="text-2xl font-bold text-white">{expert.name}</h3>
          <p className="text-purple-300">{expert.title}</p>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
        <h4 className="text-xl font-bold text-white mb-4">Career Progression</h4>
        <div className="space-y-4">
          {expert.careerPath.map((step, idx) => (
            <div key={idx} className="relative flex gap-4">
              {idx < expert.careerPath.length - 1 && (
                <div className="absolute left-6 top-12 w-1 h-full bg-gradient-to-b from-purple-500/50 to-transparent"></div>
              )}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold relative z-10">
                {idx + 1}
              </div>
              <div className="flex-1 pb-4">
                <h5 className="text-lg font-bold text-white">{step.role}</h5>
                <p className="text-purple-300">{step.company}</p>
                <p className="text-purple-400 text-sm">{step.years}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-2xl p-6 border border-green-500/30">
        <h4 className="text-xl font-bold text-white mb-4">Key Lessons</h4>
        <ul className="space-y-2 text-green-200">
          <li className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
            <span>Focus on solving real user problems early in your career</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
            <span>Build cross-functional relationships across teams</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
            <span>Always measure impact with data and metrics</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
            <span>Seek feedback frequently and iterate quickly</span>
          </li>
        </ul>
      </div>

      <button
        onClick={() => setActiveTab('find')}
        className="w-full px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-white transition-all border border-white/20"
      >
        ← Back to Expert List
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full max-h-[90vh] bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-400" />
            <h2 className="text-3xl font-bold text-white">Expert Mentors</h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('find')}
            className={`px-6 py-4 font-semibold transition-all ${
              activeTab === 'find'
                ? 'text-white border-b-2 border-blue-500'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            Find Experts
          </button>
          <button
            onClick={() => setActiveTab('career-path')}
            className={`px-6 py-4 font-semibold transition-all ${
              activeTab === 'career-path'
                ? 'text-white border-b-2 border-blue-500'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            Career Paths
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {activeTab === 'find' && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                  <input
                    type="text"
                    placeholder="Search by name, role, or expertise..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="pl-12 pr-8 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none cursor-pointer"
                  >
                    {filterOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-slate-800">
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Expert Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {filteredExperts.map(expert => (
                  <ExpertCard key={expert.id} expert={expert} />
                ))}
              </div>

              {filteredExperts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-purple-300 text-lg">No experts found matching your criteria.</p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedFilter('all');
                    }}
                    className="mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-semibold text-white transition-all"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'career-path' && (
            <div className="space-y-8">
              {experts.map(expert => (
                <CareerPath key={expert.id} expert={expert} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpertMentor;