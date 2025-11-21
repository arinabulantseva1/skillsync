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
  Building2,
  Star,
  Calendar,
  Link as LinkIcon,
  ChevronRight,
} from "lucide-react";
import ChatBot, { ChatBubble } from "./ChatBot";

const SkillPathApp = () => {
  const [screen, setScreen] = useState("landing");
  const [profileStep, setProfileStep] = useState(1);
  const [resultsTab, setResultsTab] = useState("overview");
  const [activeMentor, setActiveMentor] = useState(null);
  const [showChatBot, setShowChatBot] = useState(false);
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
            "Launched mentorship circle program",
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
            "Shipped key grid modernization program",
            "Built cross-functional rituals",
          ],
        },
        {
          role: "Senior Engineering Manager",
          duration: "2018-2020",
          highlights: [
            "Launched rotational leadership program",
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

  const renderLandingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Building2 className="w-7 h-7 text-blue-600" />
            <div>
              <div className="text-xl font-semibold text-slate-900">
                EDF SkillSync
              </div>
              <div className="text-xs text-slate-500">
                Internal Growth Intelligence Hub
              </div>
            </div>
          </div>
          <nav className="flex items-center space-x-6 text-sm">
            <a href="#" className="text-slate-600 hover:text-slate-900">
              My Development
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900">
              Internal Roles
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900">
              Learning Hub
            </a>
            <button className="px-4 py-2 text-blue-600 font-medium">
              Employee Portal
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              <span>Powered by Company Competency Framework</span>
            </div>

            <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Chart Your Path Within EDF
            </h1>

            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Assess your skills against our competency framework, identify
              development opportunities, and connect with colleagues who have
              navigated similar career transitions within the organization.
            </p>

            <div className="flex items-center space-x-4 mb-12">
              <button
                onClick={() => setScreen("profile")}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2"
              >
                <span>Start Career Assessment</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold rounded-lg transition-colors">
                Browse Internal Roles
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">
                  15 min
                </div>
                <div className="text-sm text-slate-600">
                  Competency Assessment
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">
                  500+
                </div>
                <div className="text-sm text-slate-600">
                  Internal Transitions/Year
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">
                  85%
                </div>
                <div className="text-sm text-slate-600">
                  Development Success Rate
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
              <div className="space-y-6">
                <div className="flex items-start space-x-4 pb-6 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Company Competency Alignment
                    </h3>
                    <p className="text-sm text-slate-600">
                      Evaluate your skills against EDF's competency framework
                      across technical, leadership, and values dimensions
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 pb-6 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Book className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Visual Development Roadmap
                    </h3>
                    <p className="text-sm text-slate-600">
                      Detailed learning pathways with milestones, resources, and
                      time commitments for your target role
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Mentor Discovery & Connection
                    </h3>
                    <p className="text-sm text-slate-600">
                      Find colleagues who successfully made your desired
                      transition and request mentorship
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">
                    Internal Mobility Initiative
                  </h4>
                  <p className="text-sm text-blue-700">
                    Part of EDF's commitment to developing talent from within.
                    All employees encouraged to explore internal opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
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
              <Building2 className="w-7 h-7 text-blue-600" />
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
                        EDF prioritizes internal promotions and lateral moves.
                        Employees who pursue internal opportunities gain deeper
                        organizational knowledge while maintaining relationships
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
                          We'll analyze your profile against the target role's
                          requirements and create a personalized roadmap with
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
              "EM Shadowing Program",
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
              "Take ownership of a project requiring coordination across multiple teams. Practice stakeholder management, technical decision-making, and communication.",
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
              "Begin developing people skills by formally mentoring a junior team member. Practice giving feedback, setting goals, and supporting their growth.",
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
              "Develop and present a technical strategy proposal addressing a real team challenge. Practice executive communication and strategic framing.",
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
              "Intensive internal program covering people management fundamentals: hiring, performance management, career development, and organizational dynamics.",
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
              <Building2 className="w-7 h-7 text-blue-600" />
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
                delivery wins into executive storytelling while deepening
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

  return (
    <>
      {screen === "landing" && renderLandingScreen()}
      {screen === "profile" && renderProfileScreen()}
      {screen === "results" && renderResultsScreen()}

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
