import React, { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Target,
  Book,
  Users,
  MessageCircle,
  Award,
  Clock,
  GraduationCap,
  Star,
  Calendar,
  Link as LinkIcon,
  ChevronRight,
  Plus,
  X,
  Eye,
  Briefcase,
} from "lucide-react";
import ChatBot, { ChatBubble } from "./ChatBot";

const SkillPathApp = () => {
  const [screen, setScreen] = useState("landing");
  const [profileStep, setProfileStep] = useState(1);
  const [resultsTab, setResultsTab] = useState("overview");
  const [activeMentor, setActiveMentor] = useState(null);
  const [showChatBot, setShowChatBot] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [viewingProfile, setViewingProfile] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" or "signup"
  const [pendingAssessmentData, setPendingAssessmentData] = useState(null);
  const [authFormData, setAuthFormData] = useState({
    email: "",
    password: "",
    name: "",
    employeeId: "",
  });
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    currentRole: "",
    department: "",
    yearsAtCompany: "",
    targetRole: "",
    responsibilities: [],
    competencies: [],
    experience: "",
  });
  const [newSkillForm, setNewSkillForm] = useState({
    name: "",
    category: "",
    proficiencyLevel: "",
    yearsOfExperience: "",
    description: "",
    achievements: "",
  });

  // Mock user data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Sarah Chen",
      employeeId: "EDF-001",
      currentRole: "Senior Engineering Manager",
      department: "Engineering",
      avatar: "SC",
      skills: [
        {
          id: 1,
          name: "System Design",
          category: "Technical",
          proficiencyLevel: "Expert",
          yearsOfExperience: 5,
          description: "Architecting scalable distributed systems",
          achievements: "Led migration to microservices architecture serving 10M+ users",
        },
        {
          id: 2,
          name: "People Development",
          category: "Soft Skills",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Mentoring and developing high-performing teams",
          achievements: "Developed 12 engineers, 3 promoted to senior roles",
        },
        {
          id: 3,
          name: "Strategic Thinking",
          category: "Leadership",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Long-term planning and organisational strategy",
          achievements: "Created 3-year platform roadmap adopted company-wide",
        },
        {
          id: 6,
          name: "Emotional Intelligence",
          category: "Soft Skills",
          proficiencyLevel: "Expert",
          yearsOfExperience: 6,
          description: "Understanding and managing emotions in workplace relationships",
          achievements: "Resolved team conflicts and improved collaboration by 40%",
        },
        {
          id: 7,
          name: "Data Analysis",
          category: "Data",
          proficiencyLevel: "Intermediate",
          yearsOfExperience: 3,
          description: "Analyzing metrics and making data-driven decisions",
          achievements: "Implemented analytics dashboard used by 50+ stakeholders",
        },
      ],
      careerJourney: [
        {
          role: "Software Engineer II",
          duration: "2017-2019",
          highlights: ["Led migration to microservices", "Launched mentorship programme"],
        },
        {
          role: "Engineering Manager",
          duration: "2019-2021",
          highlights: ["Scaled team from 4 to 12", "Introduced growth plans"],
        },
        {
          role: "Senior Engineering Manager",
          duration: "2021-Present",
          highlights: ["Drives platform strategy", "Coaches new managers"],
        },
      ],
    },
    {
      id: 2,
      name: "Marcus Johnson",
      employeeId: "EDF-002",
      currentRole: "Principal Engineer",
      department: "Engineering",
      avatar: "MJ",
      skills: [
        {
          id: 4,
          name: "Cloud Architecture",
          category: "Technical",
          proficiencyLevel: "Expert",
          yearsOfExperience: 6,
          description: "Multi-cloud infrastructure and platform design",
          achievements: "Built cloud platform serving 50+ services",
        },
        {
          id: 5,
          name: "Technical Leadership",
          category: "Leadership",
          proficiencyLevel: "Expert",
          yearsOfExperience: 5,
          description: "Leading technical initiatives across the organisation",
          achievements: "Championed API standards adopted by 20+ teams",
        },
        {
          id: 8,
          name: "Communication",
          category: "Soft Skills",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 5,
          description: "Clear and effective communication across teams",
          achievements: "Delivered 20+ technical presentations to executive leadership",
        },
        {
          id: 9,
          name: "Data Visualisation",
          category: "Data",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Creating compelling visual representations of complex data",
          achievements: "Built executive dashboards tracking key platform metrics",
        },
        {
          id: 10,
          name: "Problem Solving",
          category: "Soft Skills",
          proficiencyLevel: "Expert",
          yearsOfExperience: 7,
          description: "Analytical thinking and creative solution development",
          achievements: "Resolved critical production incidents with innovative solutions",
        },
      ],
      careerJourney: [
        {
          role: "Senior Software Engineer",
          duration: "2016-2019",
          highlights: ["Built data platform", "Championed API standards"],
        },
        {
          role: "Staff Engineer",
          duration: "2019-2021",
          highlights: ["Led multi-cloud initiative", "Developed architecture guild"],
        },
        {
          role: "Principal Engineer",
          duration: "2021-Present",
          highlights: ["Owns architecture vision", "Mentors staff+ engineers"],
        },
      ],
    },
    {
      id: 3,
      name: "Corey Knight",
      employeeId: "EDF-003",
      currentRole: "Software Engineer",
      department: "Engineering",
      avatar: "CK",
      skills: [
        {
          id: 11,
          name: "JavaScript",
          category: "Technical",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Modern JavaScript development with ES6+ features",
          achievements: "Built 10+ production applications using React and Node.js",
        },
        {
          id: 12,
          name: "API Development",
          category: "Technical",
          proficiencyLevel: "Intermediate",
          yearsOfExperience: 3,
          description: "RESTful and GraphQL API design and implementation",
          achievements: "Developed APIs serving 100K+ daily requests",
        },
        {
          id: 13,
          name: "Problem Solving",
          category: "Soft Skills",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Analytical approach to debugging and optimization",
          achievements: "Reduced app load time by 60% through performance optimization",
        },
        {
          id: 14,
          name: "Collaboration",
          category: "Soft Skills",
          proficiencyLevel: "Intermediate",
          yearsOfExperience: 3,
          description: "Working effectively in cross-functional teams",
          achievements: "Contributed to 15+ successful sprint deliveries",
        },
      ],
      careerJourney: [
        {
          role: "Junior Software Engineer",
          duration: "2021-2022",
          highlights: ["Learned full-stack development", "Contributed to 3 major features"],
        },
        {
          role: "Software Engineer",
          duration: "2022-Present",
          highlights: ["Led frontend architecture redesign", "Mentored 2 junior developers"],
        },
      ],
    },
    {
      id: 4,
      name: "Emma Rodriguez",
      employeeId: "EDF-004",
      currentRole: "Data Analyst",
      department: "Data Science",
      avatar: "ER",
      skills: [
        {
          id: 15,
          name: "Data Analysis",
          category: "Data",
          proficiencyLevel: "Expert",
          yearsOfExperience: 5,
          description: "Statistical analysis and data modeling",
          achievements: "Created 20+ predictive models with 90%+ accuracy",
        },
        {
          id: 16,
          name: "Data Visualisation",
          category: "Data",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Creating insightful dashboards and reports",
          achievements: "Built company-wide analytics dashboard used by 200+ employees",
        },
        {
          id: 17,
          name: "SQL & Databases",
          category: "Technical",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 5,
          description: "Complex queries and database optimization",
          achievements: "Optimized queries reducing execution time by 75%",
        },
        {
          id: 18,
          name: "Communication",
          category: "Soft Skills",
          proficiencyLevel: "Advanced",
          yearsOfExperience: 4,
          description: "Presenting complex data insights to non-technical stakeholders",
          achievements: "Delivered 30+ executive presentations influencing key decisions",
        },
        {
          id: 19,
          name: "Critical Thinking",
          category: "Soft Skills",
          proficiencyLevel: "Expert",
          yearsOfExperience: 5,
          description: "Identifying patterns and drawing actionable insights",
          achievements: "Discovered revenue optimization opportunity worth $2M annually",
        },
        {
          id: 20,
          name: "Python",
          category: "Technical",
          proficiencyLevel: "Intermediate",
          yearsOfExperience: 3,
          description: "Data analysis and automation with Python",
          achievements: "Automated 15+ manual reporting processes",
        },
      ],
      careerJourney: [
        {
          role: "Junior Data Analyst",
          duration: "2019-2021",
          highlights: ["Learned data analysis fundamentals", "Built first dashboards"],
        },
        {
          role: "Data Analyst",
          duration: "2021-Present",
          highlights: ["Lead analyst for 3 major products", "Trained 5 team members"],
        },
      ],
    },
  ]);

  const companyCompetencies = {
    technical: [
      "Cloud Architecture (AWS)",
      "Data Engineering",
      "System Design",
      "API Development",
      "Security Best Practices",
      "DevOps & CI/CD",
    ],
    leadership: [
      "Strategic Thinking",
      "People Development",
      "Stakeholder Management",
      "Decision Making",
      "Change Leadership",
      "Resource Management",
    ],
    values: [
      "Customer Obsession",
      "Ownership",
      "Innovation",
      "Collaboration",
      "Results Orientation",
      "Continuous Learning",
    ],
  };

  const responsibilityOptions = [
    "Team Leadership",
    "Project Management",
    "Technical Architecture",
    "Product Development",
    "Data Analysis",
    "Customer Engagement",
    "Process Improvement",
    "Strategic Planning",
  ];

  const experienceLevels = [
    { value: "0-2", label: "0-2 years at company" },
    { value: "2-5", label: "2-5 years at company" },
    { value: "5-10", label: "5-10 years at company" },
    { value: "10+", label: "10+ years at company" },
  ];

  const mentors = [
    {
      name: "Sarah Chen",
      currentRole: "Senior Engineering Manager",
      previousRole: "Software Engineer II",
      yearsToTransition: 3.5,
      department: "Engineering",
      avatar: "SC",
      competenciesGained: [
        "Strategic Thinking",
        "People Development",
        "System Design",
      ],
      availability: "Available for coffee chats",
      matchScore: 95,
      journey: [
        {
          role: "Software Engineer II",
          duration: "2017-2019",
          highlights: [
            "Led migration to microservices",
            "Launched mentorship circle programme",
          ],
        },
        {
          role: "Engineering Manager",
          duration: "2019-2021",
          highlights: [
            "Scaled team from 4 to 12 engineers",
            "Introduced quarterly growth plans",
          ],
        },
        {
          role: "Senior Engineering Manager",
          duration: "2021-Present",
          highlights: [
            "Drives org-wide platform strategy",
            "Coaches new managers",
          ],
        },
      ],
    },
    {
      name: "Marcus Johnson",
      currentRole: "Principal Engineer",
      previousRole: "Senior Software Engineer",
      yearsToTransition: 2.5,
      department: "Engineering",
      avatar: "MJ",
      competenciesGained: [
        "Cloud Architecture",
        "Technical Leadership",
        "System Design",
      ],
      availability: "Available for mentorship",
      matchScore: 88,
      journey: [
        {
          role: "Senior Software Engineer",
          duration: "2016-2019",
          highlights: [
            "Built data platform foundations",
            "Championed API standards",
          ],
        },
        {
          role: "Staff Engineer",
          duration: "2019-2021",
          highlights: [
            "Led multi-cloud initiative",
            "Developed architecture guild",
          ],
        },
        {
          role: "Principal Engineer",
          duration: "2021-Present",
          highlights: [
            "Owns long-term architecture vision",
            "Mentors staff+ ICs",
          ],
        },
      ],
    },
    {
      name: "Priya Patel",
      currentRole: "Engineering Director",
      previousRole: "Engineering Manager",
      yearsToTransition: 4,
      department: "Engineering",
      avatar: "PP",
      competenciesGained: [
        "Strategic Planning",
        "Stakeholder Management",
        "Resource Management",
      ],
      availability: "Limited availability",
      matchScore: 82,
      journey: [
        {
          role: "Engineering Manager",
          duration: "2015-2018",
          highlights: [
            "Shipped key grid modernisation programme",
            "Built cross-functional rituals",
          ],
        },
        {
          role: "Senior Engineering Manager",
          duration: "2018-2020",
          highlights: [
            "Launched rotational leadership programme",
            "Improved org-level OKRs",
          ],
        },
        {
          role: "Engineering Director",
          duration: "2020-Present",
          highlights: [
            "Owns workforce planning for 5 teams",
            "Executive sponsor for Women@EDF",
          ],
        },
      ],
    },
  ];

  const handleResponsibilityToggle = (resp) => {
    setFormData((prev) => ({
      ...prev,
      responsibilities: prev.responsibilities.includes(resp)
        ? prev.responsibilities.filter((r) => r !== resp)
        : [...prev.responsibilities, resp],
    }));
  };

  const handleCompetencyToggle = (comp) => {
    setFormData((prev) => ({
      ...prev,
      competencies: prev.competencies.includes(comp)
        ? prev.competencies.filter((c) => c !== comp)
        : [...prev.competencies, comp],
    }));
  };

  const nextStep = () => {
    if (profileStep < 4) setProfileStep(profileStep + 1);
    else setScreen("results");
  };

  const prevStep = () => {
    if (profileStep > 1) setProfileStep(profileStep - 1);
  };

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    
    let userToSet;
    
    // If user already exists (login scenario)
    if (userData && userData.id) {
      userToSet = userData;
      setCurrentUser(userData);
    } else {
      // Create new user (signup scenario)
      const newUser = {
        id: Date.now(),
        name: userData?.name || formData.name || "",
        employeeId: userData?.employeeId || formData.employeeId || "",
        currentRole: userData?.currentRole || formData.currentRole || "",
        department: userData?.department || formData.department || "",
        targetRole: formData.targetRole || "",
        yearsAtCompany: formData.yearsAtCompany || "",
        avatar: userData?.name ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : "",
        skills: [],
        careerJourney: [],
        assessmentData: null,
      };
      
      userToSet = newUser;
      setUsers([...users, newUser]);
      setCurrentUser(newUser);
    }
    
    // If there's pending assessment data, save it to the user profile
    if (pendingAssessmentData && userToSet) {
      const assessmentInfo = {
        formData: pendingAssessmentData.formData,
        timestamp: pendingAssessmentData.timestamp,
        readinessScore: 68, // This would be calculated based on assessment
        targetRole: pendingAssessmentData.formData.targetRole,
        currentRole: pendingAssessmentData.formData.currentRole,
        competencies: pendingAssessmentData.formData.competencies,
        responsibilities: pendingAssessmentData.formData.responsibilities,
      };
      
      // Update the user with assessment data
      const updatedUser = { ...userToSet, assessmentData: assessmentInfo };
      
      setUsers(prevUsers => 
        prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u)
      );
      setCurrentUser(updatedUser);
      
      setPendingAssessmentData(null);
      
      // Redirect to profile after a brief moment
      setTimeout(() => {
        setScreen("user-profile");
      }, 500);
    }
    
    setShowAuthModal(false);
    setAuthFormData({ email: "", password: "", name: "", employeeId: "" });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setScreen("landing");
  };

  const handleAddSkill = () => {
    if (!newSkillForm.name || !newSkillForm.category || !newSkillForm.proficiencyLevel) {
      alert("Please fill in all required fields");
      return;
    }

    const newSkill = {
      id: Date.now(),
      ...newSkillForm,
      yearsOfExperience: parseInt(newSkillForm.yearsOfExperience) || 0,
    };

    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === currentUser.id
          ? { ...user, skills: [...user.skills, newSkill] }
          : user
      )
    );

    setCurrentUser((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));

    setNewSkillForm({
      name: "",
      category: "",
      proficiencyLevel: "",
      yearsOfExperience: "",
      description: "",
      achievements: "",
    });

    setScreen("profile");
  };

  // Hexagon positioning for honeycomb layout
  const getHexagonPosition = (index, total) => {
    const cols = Math.ceil(Math.sqrt(total));
    const row = Math.floor(index / cols);
    const col = index % cols;
    const hexWidth = 140; // Horizontal distance between hexagon centers
    const hexHeight = 120; // Vertical distance between rows
    const offsetX = row % 2 === 1 ? hexWidth / 2 : 0; // Offset every other row
    return {
      left: `${col * hexWidth + offsetX}px`,
      top: `${row * hexHeight}px`,
    };
  };

  // Get colour based on skill category and proficiency
  const getSkillColour = (category, proficiencyLevel) => {
    const proficiencyMap = {
      "Beginner": { intensity: "300", hover: "200" },
      "Intermediate": { intensity: "500", hover: "400" },
      "Advanced": { intensity: "600", hover: "500" },
      "Expert": { intensity: "700", hover: "600" },
    };

    const categoryColours = {
      "Technical": "blue",
      "Soft Skills": "purple",
      "Leadership": "emerald",
      "Data": "orange",
      "Communication": "pink",
      "Business": "amber",
    };

    const colour = categoryColours[category] || "grey";
    const intensity = proficiencyMap[proficiencyLevel] || { intensity: "400", hover: "300" };

    return {
      fill: `fill-${colour}-${intensity.intensity}`,
      hover: `group-hover:fill-${colour}-${intensity.hover}`,
      stroke: `#${colour === "blue" ? "1e3a8a" : colour === "purple" ? "581c87" : colour === "emerald" ? "047857" : colour === "orange" ? "9a3412" : colour === "pink" ? "831843" : colour === "amber" ? "78350f" : "1f2937"}`,
    };
  };

  const renderLandingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-emerald-50">
      <header className="bg-stone-900 border-b border-stone-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src="/skillsync.png" alt="SkillSync" className="w-14 h-14" />
            <div>
              <div className="text-2xl font-semibold text-amber-50">
                SkillSync
              </div>
              <div className="text-sm text-green-400">
                Growth Intelligence Hub
              </div>
            </div>
          </div>
          <nav className="flex items-center space-x-6 text-sm">
            {isLoggedIn && (
              <>
                <button
                  onClick={() => {
                    setViewingProfile(currentUser);
                    setScreen("user-profile");
                  }}
                  className="text-amber-200 hover:text-amber-50 transition-colors"
                >
                  My Profile
                </button>
                <button
                  onClick={() => setScreen("public-profiles")}
                  className="text-amber-200 hover:text-amber-50 transition-colors"
                >
                  Browse Profiles
                </button>
              </>
            )}
            {isLoggedIn && currentUser && (
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-green-900/30 border border-green-700 rounded-lg">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold">
                  {currentUser.avatar}
                </div>
                <span className="text-sm text-amber-200">{currentUser.name}</span>
              </div>
            )}
            <button
              onClick={isLoggedIn ? handleLogout : () => handleLogin(users.find(u => u.id === 3))}
              className="px-4 py-2 bg-green-700 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
            >
              {isLoggedIn ? "Logout" : "Login"}
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              <span>Powered by Company Competency Framework</span>
            </div>

            <h1 className="text-5xl font-bold text-stone-900 mb-6 leading-tight">
              Chart Your Path Within EDF
            </h1>

            <p className="text-xl text-stone-700 mb-8 leading-relaxed">
              Assess your skills against our competency framework and identify
              development opportunities to advance your career.
            </p>

            <div className="flex items-center space-x-4 mb-12">
              {isLoggedIn ? (
                <button
                  onClick={() => setScreen("add-skill")}
                  className="px-8 py-4 bg-green-700 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2 shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add a Skill</span>
                </button>
              ) : (
                <button
                  onClick={() => setScreen("profile")}
                  className="px-8 py-4 bg-green-700 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2 shadow-lg"
                >
                  <span>Start Self Assessment</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-8 border border-stone-200">
              <div className="space-y-6">
                <div className="flex items-start space-x-4 pb-6 border-b border-stone-100">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-1">
                      Company Competency Alignment
                    </h3>
                    <p className="text-sm text-stone-600">
                      Evaluate your skills against EDF's competency framework
                      across technical, leadership, and values dimensions
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Book className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-1">
                      Visual Development Roadmap
                    </h3>
                    <p className="text-sm text-stone-600">
                      Detailed learning pathways with milestones, resources, and
                      time commitments for your target role
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-green-700 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">
                    Professional Growth Initiative
                  </h4>
                  <p className="text-sm text-green-700">
                    Part of EDF's commitment to developing talent from within.
                    All employees encouraged to explore growth opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const renderAddSkillScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-emerald-50">
      <header className="bg-stone-900 border-b border-stone-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src="/skillsync.png" alt="SkillSync" className="w-14 h-14" />
            <div>
              <div className="text-2xl font-semibold text-amber-50">SkillSync</div>
              <div className="text-sm text-green-400">Add New Skill</div>
            </div>
          </div>
          <button
            onClick={() => setScreen("landing")}
            className="text-amber-200 hover:text-amber-50 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl shadow-lg border border-stone-200 p-8">
          <h2 className="text-3xl font-bold text-stone-900 mb-6">Add a New Skill</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Skill Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Python Programming, Project Management"
                value={newSkillForm.name}
                onChange={(e) => setNewSkillForm({ ...newSkillForm, name: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Category *
                </label>
                <select
                  value={newSkillForm.category}
                  onChange={(e) => setNewSkillForm({ ...newSkillForm, category: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select category</option>
                  <option value="Technical">Technical</option>
                  <option value="Soft Skills">Soft Skills</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Data">Data</option>
                  <option value="Communication">Communication</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Proficiency Level *
                </label>
                <select
                  value={newSkillForm.proficiencyLevel}
                  onChange={(e) => setNewSkillForm({ ...newSkillForm, proficiencyLevel: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Years of Experience
              </label>
              <input
                type="number"
                placeholder="e.g., 3"
                value={newSkillForm.yearsOfExperience}
                onChange={(e) => setNewSkillForm({ ...newSkillForm, yearsOfExperience: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Description
              </label>
              <textarea
                placeholder="Describe your expertise in this skill"
                value={newSkillForm.description}
                onChange={(e) => setNewSkillForm({ ...newSkillForm, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Key Achievements
              </label>
              <textarea
                placeholder="List your major accomplishments with this skill"
                value={newSkillForm.achievements}
                onChange={(e) => setNewSkillForm({ ...newSkillForm, achievements: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <button
                onClick={() => setScreen("landing")}
                className="px-6 py-3 border-2 border-stone-300 hover:border-stone-400 text-stone-700 font-semibold rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSkill}
                className="px-6 py-3 bg-green-700 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Skill</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const renderUserProfileScreen = () => {
    const user = viewingProfile || currentUser;
    if (!user) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-emerald-50">
        <header className="bg-stone-900 border-b border-stone-700">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src="/skillsync.png" alt="SkillSync" className="w-14 h-14" />
              <div>
                <div className="text-2xl font-semibold text-amber-50">SkillSync</div>
                <div className="text-sm text-green-400">Profile</div>
              </div>
            </div>
            <button
              onClick={() => {
                setViewingProfile(null);
                setScreen("landing");
              }}
              className="text-amber-200 hover:text-amber-50 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* User Header */}
          <div className="bg-white rounded-xl shadow-lg border border-stone-200 p-8 mb-8">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-3xl">
                  {user.avatar}
                </div>
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-3xl font-bold text-stone-900">{user.name}</h1>
                    {currentUser?.id === user.id && (
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full">Your Profile</span>
                    )}
                  </div>
                  <p className="text-lg text-stone-600">{user.currentRole}</p>
                  <p className="text-sm text-stone-500">{user.department} • {user.employeeId}</p>
                </div>
              </div>
              {currentUser?.id === user.id && (
                <button
                  onClick={() => setScreen("add-skill")}
                  className="px-4 py-2 bg-green-700 hover:bg-green-600 text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Skill</span>
                </button>
              )}
            </div>
          </div>

          {/* Career Goals & Assessment */}
          {user.assessmentData && (
            <div className="bg-white rounded-xl shadow-lg border border-stone-200 p-8 mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <Target className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-stone-900">Career Goals & Development</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-sm text-blue-600 font-semibold mb-1">Target Role</div>
                  <div className="text-lg font-bold text-blue-900">{user.assessmentData.targetRole || user.targetRole}</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-sm text-green-600 font-semibold mb-1">Readiness Score</div>
                  <div className="text-lg font-bold text-green-900">{user.assessmentData.readinessScore}%</div>
                </div>
              </div>

              {user.assessmentData.competencies && user.assessmentData.competencies.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-stone-700 mb-3">Current Competencies</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.assessmentData.competencies.map((comp, idx) => (
                      <span key={idx} className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {user.assessmentData.responsibilities && user.assessmentData.responsibilities.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-stone-700 mb-3">Current Responsibilities</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.assessmentData.responsibilities.map((resp, idx) => (
                      <span key={idx} className="px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-sm">
                        {resp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {currentUser?.id === user.id && (
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <button
                    onClick={() => setScreen("results")}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Full Development Plan</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Skills Honeycomb */}
          <div className="bg-white rounded-xl shadow-lg border border-stone-200 p-8 mb-8">
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-2xl font-bold text-stone-900">Skills Mastery</h2>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center space-x-1.5 px-2 py-1 bg-blue-50 rounded-full">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span className="text-xs text-stone-700">Technical</span>
                </div>
                <div className="flex items-center space-x-1.5 px-2 py-1 bg-purple-50 rounded-full">
                  <div className="w-3 h-3 rounded-full bg-purple-600"></div>
                  <span className="text-xs text-stone-700">Soft Skills</span>
                </div>
                <div className="flex items-center space-x-1.5 px-2 py-1 bg-emerald-50 rounded-full">
                  <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                  <span className="text-xs text-stone-700">Leadership</span>
                </div>
                <div className="flex items-center space-x-1.5 px-2 py-1 bg-orange-50 rounded-full">
                  <div className="w-3 h-3 rounded-full bg-orange-600"></div>
                  <span className="text-xs text-stone-700">Data</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-stone-600 mb-6">Colour intensity increases with proficiency level (lighter = beginner, darker = expert)</p>
            <div className="relative" style={{ minHeight: "400px" }}>
              {user.skills.map((skill, index) => {
                const position = getHexagonPosition(index, user.skills.length);
                return (
                  <button
                    key={skill.id}
                    onClick={() => setSelectedSkill(skill)}
                    className="absolute group transition-all duration-300 hover:scale-110"
                    style={position}
                  >
                    <svg width="160" height="139" viewBox="0 0 120 104" style={{ background: 'transparent' }}>
                      <polygon
                        points="60,2 115,28 115,76 60,102 5,76 5,28"
                        fill={
                          skill.category === "Technical" ? (
                            skill.proficiencyLevel === "Expert" ? "#1e40af" :
                            skill.proficiencyLevel === "Advanced" ? "#3b82f6" :
                            skill.proficiencyLevel === "Intermediate" ? "#60a5fa" :
                            "#93c5fd"
                          ) : skill.category === "Soft Skills" ? (
                            skill.proficiencyLevel === "Expert" ? "#6b21a8" :
                            skill.proficiencyLevel === "Advanced" ? "#9333ea" :
                            skill.proficiencyLevel === "Intermediate" ? "#a855f7" :
                            "#c084fc"
                          ) : skill.category === "Leadership" ? (
                            skill.proficiencyLevel === "Expert" ? "#047857" :
                            skill.proficiencyLevel === "Advanced" ? "#059669" :
                            skill.proficiencyLevel === "Intermediate" ? "#10b981" :
                            "#34d399"
                          ) : skill.category === "Data" ? (
                            skill.proficiencyLevel === "Expert" ? "#c2410c" :
                            skill.proficiencyLevel === "Advanced" ? "#ea580c" :
                            skill.proficiencyLevel === "Intermediate" ? "#f97316" :
                            "#fb923c"
                          ) : (
                            skill.proficiencyLevel === "Expert" ? "#44403c" :
                            skill.proficiencyLevel === "Advanced" ? "#57534e" :
                            skill.proficiencyLevel === "Intermediate" ? "#78716c" :
                            "#a8a29e"
                          )
                        }
                        stroke={
                          skill.category === "Technical" ? (
                            skill.proficiencyLevel === "Expert" ? "#1e3a8a" :
                            skill.proficiencyLevel === "Advanced" ? "#1e40af" :
                            skill.proficiencyLevel === "Intermediate" ? "#3b82f6" :
                            "#60a5fa"
                          ) : skill.category === "Soft Skills" ? (
                            skill.proficiencyLevel === "Expert" ? "#581c87" :
                            skill.proficiencyLevel === "Advanced" ? "#6b21a8" :
                            skill.proficiencyLevel === "Intermediate" ? "#9333ea" :
                            "#a855f7"
                          ) : skill.category === "Leadership" ? (
                            skill.proficiencyLevel === "Expert" ? "#065f46" :
                            skill.proficiencyLevel === "Advanced" ? "#047857" :
                            skill.proficiencyLevel === "Intermediate" ? "#059669" :
                            "#10b981"
                          ) : skill.category === "Data" ? (
                            skill.proficiencyLevel === "Expert" ? "#9a3412" :
                            skill.proficiencyLevel === "Advanced" ? "#c2410c" :
                            skill.proficiencyLevel === "Intermediate" ? "#ea580c" :
                            "#f97316"
                          ) : (
                            skill.proficiencyLevel === "Expert" ? "#292524" :
                            skill.proficiencyLevel === "Advanced" ? "#44403c" :
                            skill.proficiencyLevel === "Intermediate" ? "#57534e" :
                            "#78716c"
                          )
                        }
                        strokeWidth="3"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
                      <p className="font-semibold text-sm leading-tight mb-0.5 text-white">
                        {skill.name}
                      </p>
                      <p className="text-white text-sm">{skill.category}</p>
                      <p className="text-white text-xs font-medium mt-0.5">{skill.proficiencyLevel}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Career Journey */}
          <div className="bg-white rounded-xl shadow-lg border border-stone-200 p-8">
            <h2 className="text-2xl font-bold text-stone-900 mb-6">Career Journey</h2>
            <div className="relative pl-8">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-green-600"></div>
              <div className="space-y-8">
                {user.careerJourney.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-6 w-3 h-3 rounded-full bg-green-600 border-4 border-white"></div>
                    <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-stone-900">{step.role}</h3>
                        <span className="text-sm text-stone-600">{step.duration}</span>
                      </div>
                      <ul className="space-y-2">
                        {step.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="text-sm text-stone-700 flex items-start">
                            <CheckCircle2 className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Skill Detail Modal */}
        {selectedSkill && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8 relative">
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-3xl font-bold text-stone-900">{selectedSkill.name}</h2>
                  <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                    {selectedSkill.proficiencyLevel}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-stone-600">
                  <span className="px-3 py-1 bg-stone-100 rounded-full">{selectedSkill.category}</span>
                  <span>{selectedSkill.yearsOfExperience} years experience</span>
                </div>
              </div>

              {selectedSkill.description && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">Description</h3>
                  <p className="text-stone-700">{selectedSkill.description}</p>
                </div>
              )}

              {selectedSkill.achievements && (
                <div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">Key Achievements</h3>
                  <p className="text-stone-700">{selectedSkill.achievements}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPublicProfilesScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-emerald-50">
      <header className="bg-stone-900 border-b border-stone-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src="/skillsync.png" alt="SkillSync" className="w-14 h-14" />
            <div>
              <div className="text-2xl font-semibold text-amber-50">SkillSync</div>
              <div className="text-sm text-green-400">Browse Profiles</div>
            </div>
          </div>
          <button
            onClick={() => setScreen("landing")}
            className="text-amber-200 hover:text-amber-50 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">Explore Career Journeys</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="bg-white rounded-xl shadow-lg border border-stone-200 p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-xl">
                  {user.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-stone-900">{user.name}</h3>
                  <p className="text-sm text-stone-600">{user.currentRole}</p>
                  <p className="text-xs text-stone-500">{user.department}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-stone-600 mb-2">Skills: {user.skills.length}</p>
                <div className="flex flex-wrap gap-2">
                  {user.skills.slice(0, 3).map((skill) => (
                    <span key={skill.id} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      {skill.name}
                    </span>
                  ))}
                  {user.skills.length > 3 && (
                    <span className="px-2 py-1 bg-stone-100 text-stone-600 text-xs rounded-full">
                      +{user.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={() => {
                  setViewingProfile(user);
                  setScreen("user-profile");
                }}
                className="w-full px-4 py-2 bg-green-700 hover:bg-green-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Eye className="w-4 h-4" />
                <span>View Profile</span>
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );

  const renderProfileScreen = () => {
    const progress = (profileStep / 4) * 100;

    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/skillsync.png" alt="SkillSync" className="w-7 h-7" />
              <span className="text-xl font-semibold text-slate-900">
                EDF SkillSync
              </span>
            </div>
            <button
              onClick={() => setScreen("landing")}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Exit Assessment
            </button>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-6 py-12">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-slate-600">
                Step {profileStep} of 4
              </span>
              <span className="text-sm text-slate-500">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            {profileStep === 1 && (
              <div className="space-y-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Current Role Information
                  </h2>
                  <p className="text-slate-600">
                    Help us understand your starting point within EDF
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Employee ID
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., TC-12345"
                      value={formData.employeeId}
                      onChange={(e) =>
                        setFormData({ ...formData, employeeId: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Department
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Engineering, Product"
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({ ...formData, department: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Current Role Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Senior Software Engineer, Product Manager II"
                    value={formData.currentRole}
                    onChange={(e) =>
                      setFormData({ ...formData, currentRole: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Time at EDF
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {experienceLevels.map((level) => (
                      <button
                        key={level.value}
                        onClick={() =>
                          setFormData({
                            ...formData,
                            yearsAtCompany: level.value,
                          })
                        }
                        className={`px-4 py-3 rounded-lg border-2 text-left font-medium transition-all ${
                          formData.yearsAtCompany === level.value
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {profileStep === 2 && (
              <div className="space-y-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Target Role
                  </h2>
                  <p className="text-slate-600">
                    Which internal role are you aspiring toward?
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Target Role Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Engineering Manager, Staff Engineer, Senior Product Manager"
                    value={formData.targetRole}
                    onChange={(e) =>
                      setFormData({ ...formData, targetRole: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Browse internal job postings or enter a role you're
                    interested in
                  </p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-blue-900">
                      <p className="font-medium mb-1">
                        Why Internal Mobility Matters
                      </p>
                      <p className="text-blue-700">
                        EDF prioritises internal promotions and lateral moves.
                        Employees who pursue internal opportunities gain deeper
                        organisational knowledge whilst maintaining relationships
                        and institutional context.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {profileStep === 3 && (
              <div className="space-y-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Current Competencies
                  </h2>
                  <p className="text-slate-600">
                    Select competencies you currently demonstrate in your role
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Current Responsibilities
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {responsibilityOptions.map((resp) => (
                      <button
                        key={resp}
                        onClick={() => handleResponsibilityToggle(resp)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium text-left transition-all ${
                          formData.responsibilities.includes(resp)
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        {resp}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    EDF Competencies You've Demonstrated
                  </label>

                  {Object.entries(companyCompetencies).map(
                    ([category, comps]) => (
                      <div key={category} className="mb-4">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 capitalize">
                          {category}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {comps.map((comp) => (
                            <button
                              key={comp}
                              onClick={() => handleCompetencyToggle(comp)}
                              className={`px-3 py-2 rounded-lg border text-sm text-left transition-all ${
                                formData.competencies.includes(comp)
                                  ? "border-green-600 bg-green-50 text-green-700"
                                  : "border-slate-200 hover:border-slate-300 text-slate-700"
                              }`}
                            >
                              {comp}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {profileStep === 4 && (
              <div className="space-y-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Assessment Summary
                  </h2>
                  <p className="text-slate-600">
                    Review your profile before generating your development plan
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                    <h3 className="font-semibold text-slate-900 mb-4">
                      Profile Overview
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Name:</span>
                        <div className="font-medium text-slate-900 mt-1">
                          {formData.name || "Not provided"}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-500">Employee ID:</span>
                        <div className="font-medium text-slate-900 mt-1">
                          {formData.employeeId || "Not provided"}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-500">Current Role:</span>
                        <div className="font-medium text-slate-900 mt-1">
                          {formData.currentRole || "Not provided"}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-500">Target Role:</span>
                        <div className="font-medium text-slate-900 mt-1">
                          {formData.targetRole || "Not provided"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-slate-900 mb-3">
                      Selected Competencies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {formData.competencies.length > 0 ? (
                        formData.competencies.map((comp) => (
                          <span
                            key={comp}
                            className="px-3 py-1 bg-white rounded-full text-sm text-slate-700 border border-slate-200"
                          >
                            {comp}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-slate-600">
                          No competencies selected
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div className="text-sm text-green-900">
                        <p className="font-medium mb-1">
                          Ready to Generate Your Development Plan
                        </p>
                        <p className="text-green-700">
                          We'll analyse your profile against the target role's
                          requirements and create a personalised roadmap with
                          mentor recommendations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
              <button
                onClick={prevStep}
                disabled={profileStep === 1}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  profileStep === 1
                    ? "opacity-40 cursor-not-allowed text-slate-400"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                onClick={nextStep}
                className="flex items-center space-x-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <span>
                  {profileStep === 4 ? "Generate Development Plan" : "Continue"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };

  const renderResultsScreen = () => {
    const readinessScore = 68;
    const competencyGaps = {
      acquired: [
        { name: "API Development", level: 3, category: "Technical" },
        { name: "Collaboration", level: 3, category: "Values" },
        { name: "Project Management", level: 2, category: "Leadership" },
      ],
      developing: [
        {
          name: "Cloud Architecture (AWS)",
          level: 2,
          target: 3,
          category: "Technical",
        },
        {
          name: "Strategic Thinking",
          level: 1,
          target: 3,
          category: "Leadership",
        },
        {
          name: "People Development",
          level: 1,
          target: 2,
          category: "Leadership",
        },
      ],
      required: [
        { name: "System Design", level: 0, target: 3, category: "Technical" },
        {
          name: "Stakeholder Management",
          level: 0,
          target: 3,
          category: "Leadership",
        },
        {
          name: "Resource Management",
          level: 0,
          target: 2,
          category: "Leadership",
        },
      ],
    };

    const describeSkills = (skills) => {
      if (!skills || skills.length === 0) return "key proficiencies";
      const names = skills.map((s) => s.name);
      if (names.length === 1) return names[0];
      if (names.length === 2) return `${names[0]} and ${names[1]}`;
      return `${names.slice(0, 2).join(", ")} and others`;
    };

    const developmentRoadmap = [
      {
        phase: "Months 1-3: Foundation Building",
        focus: "Core Technical & Leadership Fundamentals",
        milestones: [
          {
            title: "Complete System Design Fundamentals Course",
            description:
              "Internal EDF learning path covering architectural patterns, scalability principles, and design tradeoffs. Self-paced with weekly cohort discussions.",
            timeCommitment: "4-6 hours/week",
            resources: [
              "EDF Learning Hub: System Design Series",
              "Weekly Architecture Review Sessions",
              "Practice Design Exercises",
            ],
            deliverable:
              "Design document for a sample system reviewed by senior engineer",
          },
          {
            title: "Shadow Senior Engineering Manager",
            description:
              "Attend planning meetings, 1-on-1s, and decision-making sessions with an EM mentor. Observe how they balance technical and people responsibilities.",
            timeCommitment: "3-4 hours/week",
            resources: [
              "EM Shadowing Programme",
              "Mentor Assignment",
              "Reflection Journal Template",
            ],
            deliverable:
              "Written reflection on key learnings and leadership patterns observed",
          },
        ],
      },
      {
        phase: "Months 4-6: Applied Development",
        focus: "Hands-on Practice & Skill Demonstration",
        milestones: [
          {
            title: "Lead Cross-Team Technical Initiative",
            description:
              "Take ownership of a project requiring coordination across multiple teams. Practise stakeholder management, technical decision-making, and communication.",
            timeCommitment: "8-10 hours/week (project time)",
            resources: [
              "Technical Leadership Framework",
              "Stakeholder Mapping Template",
              "Progress Review Sessions",
            ],
            deliverable:
              "Successfully delivered project with documentation and team feedback",
          },
          {
            title: "Mentor Junior Engineer",
            description:
              "Begin developing people skills by formally mentoring a junior team member. Practise giving feedback, setting goals, and supporting their growth.",
            timeCommitment: "2-3 hours/week",
            resources: [
              "Mentorship Guidelines",
              "Goal-Setting Framework",
              "Feedback Training Module",
            ],
            deliverable:
              "Mentee shows measurable progress; positive feedback collected",
          },
        ],
      },
      {
        phase: "Months 7-9: Leadership Emergence",
        focus: "Strategic Thinking & People Leadership",
        milestones: [
          {
            title: "Present Technical Strategy to Leadership",
            description:
              "Develop and present a technical strategy proposal addressing a real team challenge. Practise executive communication and strategic framing.",
            timeCommitment: "5-6 hours/week",
            resources: [
              "Strategy Template",
              "Executive Presentation Workshop",
              "Leadership Review Panel",
            ],
            deliverable: "Approved strategy proposal with implementation plan",
          },
          {
            title: "Participate in Engineering Manager Bootcamp",
            description:
              "Intensive internal programme covering people management fundamentals: hiring, performance management, career development, and organisational dynamics.",
            timeCommitment: "6-8 hours/week (2-week intensive)",
            resources: [
              "EM Bootcamp Curriculum",
              "Case Studies",
              "Role-Playing Sessions",
              "HR Partnership",
            ],
            deliverable: "Completion certificate and readiness assessment",
          },
        ],
      },
    ];

    const resultTabs = [
      { id: "overview", label: "Overview" },
      { id: "gap-analysis", label: "Gap Analysis" },
      { id: "roadmap", label: "Roadmap" },
      { id: "mentors", label: "Mentors" },
    ];

    const selectedMentor = activeMentor || mentors[0];

    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/skillsync.png" alt="SkillSync" className="w-7 h-7" />
              <span className="text-xl font-semibold text-slate-900">
                EDF SkillSync
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg font-medium">
                Share with Manager
              </button>
              <button className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg font-medium">
                Export Report
              </button>
              <button
                onClick={() => setShowChatBot(true)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium flex items-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>AI Assistant</span>
              </button>
              <button
                onClick={() => {
                  setScreen("landing");
                  setProfileStep(1);
                  setFormData({
                    name: "",
                    employeeId: "",
                    currentRole: "",
                    department: "",
                    yearsAtCompany: "",
                    targetRole: "",
                    responsibilities: [],
                    competencies: [],
                    experience: "",
                  });
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
              >
                New Assessment
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-12 space-y-8">
          {/* Save Assessment Prompt for Logged Out Users */}
          {!isLoggedIn && (
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Award className="w-6 h-6" />
                    <h3 className="text-xl font-bold">
                      Save Your Assessment Results
                    </h3>
                  </div>
                  <p className="text-blue-50 mb-4">
                    Create an account or log in to save your career development plan, track your progress, and connect with mentors.
                  </p>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => {
                        setPendingAssessmentData({ formData, timestamp: Date.now() });
                        setAuthMode("signup");
                        setShowAuthModal(true);
                      }}
                      className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                    >
                      Create Account
                    </button>
                    <button
                      onClick={() => {
                        setPendingAssessmentData({ formData, timestamp: Date.now() });
                        setAuthMode("login");
                        setShowAuthModal(true);
                      }}
                      className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
                    >
                      Log In
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => {
                    // User dismissed the prompt, continue viewing without saving
                  }}
                  className="text-white hover:text-blue-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                Career Development Plan: {formData.name || "EDF Team Member"}
              </h1>
              <p className="text-slate-600">
                {formData.currentRole || "Current Role"} →{" "}
                {formData.targetRole || "Target Role"} | Employee ID:{" "}
                {formData.employeeId || "TBD"}
              </p>
            </div>
            <div className="text-right text-sm text-slate-500">
              <div>Generated</div>
              <div className="text-slate-900 font-medium">
                November 21, 2024
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <div className="flex flex-wrap gap-3">
              {resultTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setResultsTab(tab.id)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    resultsTab === tab.id
                      ? "bg-blue-600 text-white shadow"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {resultsTab === "overview" && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <div className="grid lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 flex flex-col items-center justify-center">
                  <div className="relative w-40 h-40">
                    <svg className="transform -rotate-90 w-40 h-40">
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="#e2e8f0"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="#2563eb"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 70}`}
                        strokeDashoffset={`${
                          2 * Math.PI * 70 * (1 - readinessScore / 100)
                        }`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-slate-900">
                          {readinessScore}%
                        </div>
                        <div className="text-slate-500 text-xs mt-1">Ready</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-sm font-semibold text-slate-900">
                      Competency Alignment
                    </div>
                    <div className="text-xs text-slate-500">
                      vs. Target Role
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    Readiness Summary
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Based on EDF's competency framework, you currently
                    demonstrate{" "}
                    <span className="font-semibold text-slate-900">
                      {readinessScore}% alignment
                    </span>{" "}
                    with the requirements for{" "}
                    {formData.targetRole || "your target role"}. This assessment
                    evaluates technical competencies, leadership capabilities,
                    and demonstration of company values.
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-2xl font-bold text-green-700">
                        {competencyGaps.acquired.length}
                      </div>
                      <div className="text-sm text-green-600 mt-1">
                        Competencies Acquired
                      </div>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-2xl font-bold text-yellow-700">
                        {competencyGaps.developing.length}
                      </div>
                      <div className="text-sm text-yellow-600 mt-1">
                        In Development
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-2xl font-bold text-blue-700">
                        {competencyGaps.required.length}
                      </div>
                      <div className="text-sm text-blue-600 mt-1">
                        To Acquire
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold">
                        Estimated timeline to readiness:
                      </span>{" "}
                      9-12 months with consistent development effort. This
                      aligns with typical progression timelines for similar
                      transitions at EDF.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {resultsTab === "gap-analysis" && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Competency Gap Analysis
              </h2>
              <p className="text-slate-600 mb-6">
                You currently demonstrate{" "}
                <span className="font-semibold">
                  {competencyGaps.acquired.length} core strengths
                </span>{" "}
                such as {describeSkills(competencyGaps.acquired)}, are actively
                building{" "}
                <span className="font-semibold">
                  {competencyGaps.developing.length} competencies
                </span>{" "}
                including {describeSkills(competencyGaps.developing)}, and still
                need to establish{" "}
                <span className="font-semibold">
                  {competencyGaps.required.length} priority capabilities
                </span>{" "}
                like {describeSkills(competencyGaps.required)} for the{" "}
                {formData.targetRole || "target role"}. Focus on translating
                delivery wins into executive storytelling whilst deepening
                advanced architecture exposure.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 mb-6">
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  Guided Recommendations
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  Use these signals to craft a narrative: what you already do
                  exceptionally well, how you are actively leveling up, and the
                  leadership muscles still to build.
                </p>
                <ul className="text-sm text-slate-700 space-y-3 list-disc pl-6">
                  <li>
                    <strong>Scale visible strengths:</strong> Turn{" "}
                    {describeSkills(competencyGaps.acquired)} into
                    thought-leadership assets (tech talks, lunch-and-learn
                    series, internal case studies) so decision-makers associate
                    you with those capabilities.
                  </li>
                  <li>
                    <strong>Systematize growth reps:</strong> Build weekly
                    practice loops around{" "}
                    {describeSkills(competencyGaps.developing)} with structured
                    reflection notes, mentor feedback, and measurable KPIs to
                    demonstrate momentum.
                  </li>
                  <li>
                    <strong>Engineer stretch exposure:</strong> Volunteer for
                    initiatives that demand{" "}
                    {describeSkills(competencyGaps.required)}; shadow sponsoring
                    leaders, request scoped ownership, and capture artifacts
                    proving readiness.
                  </li>
                </ul>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {[
                  {
                    title: "Double-down on strengths",
                    detail:
                      "Leverage API delivery wins and collaboration credibility to secure stretch assignments and sponsorship.",
                    tone: "bg-green-50 border-green-200 text-green-800",
                  },
                  {
                    title: "Accelerate in-flight growth",
                    detail:
                      "Treat cloud architecture and strategic thinking as weekly practice areas with mentor feedback loops.",
                    tone: "bg-yellow-50 border-yellow-200 text-yellow-800",
                  },
                  {
                    title: "Close leadership gaps",
                    detail:
                      "Target system design and stakeholder/people leadership moments in cross-team initiatives and shadow programs.",
                    tone: "bg-blue-50 border-blue-200 text-blue-800",
                  },
                ].map((rec) => (
                  <div
                    key={rec.title}
                    className={`p-4 rounded-lg border ${rec.tone}`}
                  >
                    <p className="text-sm font-semibold mb-1">{rec.title}</p>
                    <p className="text-sm">{rec.detail}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6">
                {[
                  {
                    icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
                    title: "Acquired Competencies",
                    subtitle: "Strong foundation to build upon",
                    badge: "bg-green-100 text-green-700",
                    data: competencyGaps.acquired,
                    detail: () => "✓ Meets requirement",
                    fill: () => 100,
                  },
                  {
                    icon: <TrendingUp className="w-5 h-5 text-amber-600" />,
                    title: "Developing Competencies",
                    subtitle: "Strengthen to target level",
                    badge: "bg-amber-100 text-amber-800",
                    data: competencyGaps.developing,
                    detail: (comp) => `Level ${comp.level} → ${comp.target}`,
                    fill: (comp) => (comp.level / comp.target) * 100,
                  },
                  {
                    icon: <Target className="w-5 h-5 text-blue-600" />,
                    title: "Required Competencies",
                    subtitle: "Priority development focus",
                    badge: "bg-blue-100 text-blue-800",
                    data: competencyGaps.required,
                    detail: (comp) => `Need Level ${comp.target}`,
                    fill: (comp) => (comp.level / comp.target) * 100,
                  },
                ].map((section) => (
                  <div
                    key={section.title}
                    className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="bg-slate-100 rounded-full p-2">
                          {section.icon}
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">
                            {section.title}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {section.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${section.badge}`}
                      >
                        {section.data.length} skills
                      </span>
                    </div>
                    <div className="space-y-4">
                      {section.data.map((comp) => (
                        <div
                          key={comp.name}
                          className="border border-slate-200 rounded-xl overflow-hidden"
                        >
                          <div className="px-4 py-3 bg-slate-50 flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-slate-900">
                                {comp.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {comp.category}
                              </p>
                            </div>
                            <p className="text-xs font-semibold text-slate-600">
                              {section.detail(comp)}
                            </p>
                          </div>
                          <div className="px-4 py-3 bg-white">
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                                style={{
                                  width: `${Math.min(
                                    Math.max(section.fill(comp), 0),
                                    100
                                  )}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resultsTab === "roadmap" && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  9-Month Development Roadmap
                </h2>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span>Estimated: 10-15 hours/week commitment</span>
                </div>
              </div>
              <div className="space-y-8">
                {developmentRoadmap.map((phase, phaseIdx) => (
                  <div key={phase.phase} className="relative">
                    {phaseIdx < developmentRoadmap.length - 1 && (
                      <div className="absolute left-6 top-16 w-0.5 h-full bg-slate-200"></div>
                    )}
                    <div className="flex gap-6">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg relative z-10">
                          {phaseIdx + 1}
                        </div>
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="mb-4">
                          <h3 className="text-xl font-bold text-slate-900 mb-1">
                            {phase.phase}
                          </h3>
                          <p className="text-slate-600">{phase.focus}</p>
                        </div>
                        <div className="space-y-4">
                          {phase.milestones.map((milestone, mIdx) => (
                            <div
                              key={`${phase.phase}-${mIdx}`}
                              className="border border-slate-200 rounded-lg overflow-hidden"
                            >
                              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <h4 className="font-semibold text-slate-900 mb-2">
                                      {milestone.title}
                                    </h4>
                                    <p className="text-sm text-slate-600">
                                      {milestone.description}
                                    </p>
                                  </div>
                                  <div className="ml-4 flex items-center gap-2 text-sm text-slate-600 flex-shrink-0">
                                    <Clock className="w-4 h-4" />
                                    <span>{milestone.timeCommitment}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="px-6 py-4">
                                <div className="grid md:grid-cols-2 gap-6">
                                  <div>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                      <Book className="w-4 h-4" />
                                      Resources & Support
                                    </div>
                                    <ul className="space-y-2">
                                      {milestone.resources.map((resource) => (
                                        <li
                                          key={`${milestone.title}-${resource}`}
                                          className="text-sm text-slate-600 flex items-start gap-2"
                                        >
                                          <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                          {resource}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                      <Award className="w-4 h-4" />
                                      Success Deliverable
                                    </div>
                                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                                      <p className="text-sm text-green-800">
                                        {milestone.deliverable}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">
                      Continuous Learning Support
                    </h4>
                    <p className="text-sm text-blue-700 mb-3">
                      EDF provides dedicated learning time (20% of work hours),
                      internal courses, conference budgets, and coaching support
                      to help you achieve these development goals. Work with
                      your manager to align this roadmap with your quarterly
                      objectives.
                    </p>
                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                      Schedule Development Planning Session
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {resultsTab === "mentors" && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <div className="flex items-start gap-6 flex-col lg:flex-row">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">
                        Connect with Mentors
                      </h2>
                      <p className="text-slate-600">
                        Colleagues who successfully made similar career
                        transitions
                      </p>
                    </div>
                    <div className="hidden lg:flex text-sm text-slate-500 items-center gap-2">
                      <Users className="w-4 h-4" />
                      Smart matches based on your profile
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {mentors.map((mentor) => (
                      <button
                        key={mentor.name}
                        onClick={() => setActiveMentor(mentor)}
                        className={`text-left border rounded-lg p-4 transition-all ${
                          selectedMentor?.name === mentor.name
                            ? "border-purple-400 bg-purple-50 shadow"
                            : "border-slate-200 hover:border-purple-200"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 text-white font-bold flex items-center justify-center">
                            {mentor.avatar}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {mentor.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {mentor.currentRole}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-600">
                          <span>{mentor.matchScore}% Match</span>
                          <span>
                            {mentor.yearsToTransition} yrs to transition
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full lg:w-1/2 border border-slate-200 rounded-lg p-6 bg-slate-50">
                  {selectedMentor ? (
                    <>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
                          {selectedMentor.avatar}
                        </div>
                        <div>
                          <p className="text-lg font-bold text-slate-900">
                            {selectedMentor.name}
                          </p>
                          <p className="text-sm text-slate-600">
                            {selectedMentor.currentRole}
                          </p>
                          <p className="text-xs text-slate-500">
                            Mentor since 2021 • {selectedMentor.availability}
                          </p>
                        </div>
                      </div>
                      <div className="mb-6">
                        <div className="text-xs font-semibold text-slate-500 uppercase mb-2">
                          Career Journey
                        </div>
                        <div className="relative pl-6">
                          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                          <div className="space-y-6">
                            {selectedMentor.journey.map((step, idx) => (
                              <div
                                key={`${selectedMentor.name}-${step.role}`}
                                className="relative bg-white rounded-lg border border-slate-200 p-4 shadow-sm"
                              >
                                <div className="absolute -left-3 top-5 w-3 h-3 rounded-full bg-purple-500 border-2 border-white"></div>
                                <div className="flex items-center justify-between mb-2">
                                  <div>
                                    <p className="font-semibold text-slate-900">
                                      {step.role}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                      {step.duration}
                                    </p>
                                  </div>
                                  <span className="text-xs text-purple-600 font-semibold">
                                    Step {idx + 1}
                                  </span>
                                </div>
                                <ul className="space-y-1 text-sm text-slate-600 list-disc pl-5">
                                  {step.highlights.map((highlight) => (
                                    <li
                                      key={`${selectedMentor.name}-${step.role}-${highlight}`}
                                    >
                                      {highlight}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="text-xs font-semibold text-slate-500 uppercase mb-2">
                          Signature Competencies
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selectedMentor.competenciesGained.map((comp) => (
                            <span
                              key={`${selectedMentor.name}-${comp}`}
                              className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200"
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                          <MessageCircle className="w-4 h-4" />
                          Request Mentorship
                        </button>
                        <button className="flex-1 px-4 py-2 border border-slate-300 hover:border-slate-400 text-slate-700 rounded-lg font-medium text-sm">
                          View Detailed Profile
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-slate-500 text-sm">
                      Select a mentor to view their journey.
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-6 p-4 bg-slate-100 rounded-lg border border-slate-200 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <LinkIcon className="w-5 h-5 text-slate-600 mt-0.5" />
                  <p>
                    Mentorship connections are facilitated through EDF
                    SkillSync. When you request mentorship, the mentor receives
                    your profile, development goals, and current readiness
                    summary to tailor your sessions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  };

  // Prepare analysis data for chatbot
  const getAnalysisData = () => {
    const readinessScore = 68;
    const competencyGaps = {
      acquired: [
        { name: "API Development", level: 3, category: "Technical" },
        { name: "Collaboration", level: 3, category: "Values" },
        { name: "Project Management", level: 2, category: "Leadership" },
      ],
      developing: [
        {
          name: "Cloud Architecture (AWS)",
          level: 2,
          target: 3,
          category: "Technical",
        },
        {
          name: "Strategic Thinking",
          level: 1,
          target: 3,
          category: "Leadership",
        },
        {
          name: "People Development",
          level: 1,
          target: 2,
          category: "Leadership",
        },
      ],
      required: [
        { name: "System Design", level: 0, target: 3, category: "Technical" },
        {
          name: "Stakeholder Management",
          level: 0,
          target: 3,
          category: "Leadership",
        },
        {
          name: "Resource Management",
          level: 0,
          target: 2,
          category: "Leadership",
        },
      ],
    };

    return {
      readinessScore,
      competencyGaps,
      formData,
      targetRole: formData.targetRole,
      currentRole: formData.currentRole,
      department: formData.department,
    };
  };

  // Render authentication modal
  const renderAuthModal = () => {
    const handleAuthSubmit = (e) => {
      e.preventDefault();
      
      if (authMode === "login") {
        // Mock login - log in as Corey Knight (id: 3)
        const coreyKnight = users.find(u => u.id === 3);
        if (coreyKnight) {
          handleLogin(coreyKnight);
        } else {
          alert("User not found. Please try again.");
        }
      } else {
        // Signup - create new user with assessment data
        const userData = {
          name: authFormData.name || formData.name || "",
          employeeId: authFormData.employeeId || formData.employeeId || "",
          currentRole: formData.currentRole || "",
          department: formData.department || "",
        };
        handleLogin(userData);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
          <button
            onClick={() => {
              setShowAuthModal(false);
              setAuthFormData({ email: "", password: "", name: "", employeeId: "" });
            }}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {authMode === "login" ? "Welcome Back" : "Create Your Account"}
            </h2>
            <p className="text-slate-600">
              {authMode === "login"
                ? "Log in to access your saved assessments and profile"
                : "Sign up to save your career development plan"}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === "signup" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={authFormData.name}
                  onChange={(e) =>
                    setAuthFormData({ ...authFormData, name: e.target.value })
                  }
                  placeholder={formData.name || "Enter your name"}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Employee ID
              </label>
              <input
                type="text"
                value={authFormData.employeeId}
                onChange={(e) =>
                  setAuthFormData({ ...authFormData, employeeId: e.target.value })
                }
                placeholder={formData.employeeId || "e.g., EDF-001"}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={authFormData.password}
                onChange={(e) =>
                  setAuthFormData({ ...authFormData, password: e.target.value })
                }
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              {authMode === "login" ? "Log In" : "Create Account & Save"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {authMode === "login"
                ? "Don't have an account? Sign up"
                : "Already have an account? Log in"}
            </button>
          </div>

          {authMode === "signup" && pendingAssessmentData && (
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-green-800">
                  Your assessment will be saved to your profile after signup
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {screen === "landing" && renderLandingScreen()}
      {screen === "add-skill" && renderAddSkillScreen()}
      {screen === "user-profile" && renderUserProfileScreen()}
      {screen === "public-profiles" && renderPublicProfilesScreen()}
      {screen === "profile" && renderProfileScreen()}
      {screen === "results" && renderResultsScreen()}

      {/* Authentication Modal */}
      {showAuthModal && renderAuthModal()}

      {/* ChatBot integration */}
      {screen === "results" && !showChatBot && (
        <ChatBubble onClick={() => setShowChatBot(true)} />
      )}

      {showChatBot && (
        <ChatBot
          onClose={() => setShowChatBot(false)}
          analysisData={getAnalysisData()}
        />
      )}
    </>
  );
};

export default SkillPathApp;
