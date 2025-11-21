// Competency Skill Matrix for Internal Employee Development
// This defines the skill framework used for gap analysis and recommendations

export const COMPETENCY_LEVELS = {
  NONE: 0,
  BASIC: 1,
  INTERMEDIATE: 2,
  ADVANCED: 3,
  EXPERT: 4
};

export const SKILL_CATEGORIES = {
  TECHNICAL: 'technical',
  LEADERSHIP: 'leadership', 
  BUSINESS: 'business',
  COMMUNICATION: 'communication',
  DOMAIN: 'domain'
};

// Core competency framework organized by department and role levels
export const COMPETENCY_MATRIX = {
  engineering: {
    roles: {
      'Software Engineer I': {
        technical: {
          'Programming Languages': { required: 2, preferred: 3 },
          'Version Control (Git)': { required: 2, preferred: 3 },
          'Code Review': { required: 1, preferred: 2 },
          'Testing & QA': { required: 2, preferred: 3 },
          'Debugging': { required: 2, preferred: 3 },
          'API Development': { required: 1, preferred: 2 },
          'Databases': { required: 1, preferred: 2 }
        },
        leadership: {
          'Self-Management': { required: 2, preferred: 3 },
          'Collaboration': { required: 2, preferred: 3 },
          'Mentoring Others': { required: 0, preferred: 1 }
        },
        business: {
          'Product Understanding': { required: 1, preferred: 2 },
          'Customer Focus': { required: 1, preferred: 2 }
        },
        communication: {
          'Written Communication': { required: 2, preferred: 3 },
          'Verbal Communication': { required: 2, preferred: 3 },
          'Documentation': { required: 2, preferred: 3 }
        }
      },
      'Software Engineer II': {
        technical: {
          'Programming Languages': { required: 3, preferred: 4 },
          'Version Control (Git)': { required: 3, preferred: 4 },
          'Code Review': { required: 3, preferred: 4 },
          'Testing & QA': { required: 3, preferred: 4 },
          'System Design': { required: 2, preferred: 3 },
          'API Development': { required: 3, preferred: 4 },
          'Databases': { required: 2, preferred: 3 },
          'Cloud Platforms': { required: 2, preferred: 3 },
          'CI/CD': { required: 2, preferred: 3 }
        },
        leadership: {
          'Self-Management': { required: 3, preferred: 4 },
          'Collaboration': { required: 3, preferred: 4 },
          'Mentoring Others': { required: 2, preferred: 3 },
          'Technical Leadership': { required: 1, preferred: 2 }
        },
        business: {
          'Product Understanding': { required: 2, preferred: 3 },
          'Customer Focus': { required: 2, preferred: 3 },
          'Business Impact': { required: 1, preferred: 2 }
        },
        communication: {
          'Written Communication': { required: 3, preferred: 4 },
          'Verbal Communication': { required: 3, preferred: 4 },
          'Documentation': { required: 3, preferred: 4 },
          'Cross-team Communication': { required: 2, preferred: 3 }
        }
      },
      'Senior Software Engineer': {
        technical: {
          'Programming Languages': { required: 4, preferred: 4 },
          'System Design': { required: 3, preferred: 4 },
          'Architecture': { required: 3, preferred: 4 },
          'Performance Optimization': { required: 3, preferred: 4 },
          'Cloud Platforms': { required: 3, preferred: 4 },
          'DevOps & Infrastructure': { required: 3, preferred: 4 },
          'Security': { required: 2, preferred: 3 }
        },
        leadership: {
          'Technical Leadership': { required: 3, preferred: 4 },
          'Mentoring Others': { required: 3, preferred: 4 },
          'Project Leadership': { required: 2, preferred: 3 },
          'Cross-functional Collaboration': { required: 3, preferred: 4 }
        },
        business: {
          'Product Strategy': { required: 2, preferred: 3 },
          'Business Impact': { required: 3, preferred: 4 },
          'Strategic Thinking': { required: 2, preferred: 3 }
        },
        communication: {
          'Stakeholder Management': { required: 3, preferred: 4 },
          'Technical Presentations': { required: 3, preferred: 4 },
          'Influence & Persuasion': { required: 2, preferred: 3 }
        }
      },
      'Engineering Manager': {
        technical: {
          'Technical Architecture': { required: 3, preferred: 4 },
          'System Design': { required: 3, preferred: 4 },
          'Technology Strategy': { required: 3, preferred: 4 },
          'Code Review & Standards': { required: 3, preferred: 4 }
        },
        leadership: {
          'People Management': { required: 3, preferred: 4 },
          'Team Building': { required: 3, preferred: 4 },
          'Performance Management': { required: 3, preferred: 4 },
          'Hiring & Interviewing': { required: 3, preferred: 4 },
          'Coaching & Development': { required: 3, preferred: 4 },
          'Conflict Resolution': { required: 3, preferred: 4 }
        },
        business: {
          'Strategic Planning': { required: 3, preferred: 4 },
          'Budget Management': { required: 2, preferred: 3 },
          'Business Metrics': { required: 3, preferred: 4 },
          'Product Partnership': { required: 3, preferred: 4 }
        },
        communication: {
          'Executive Communication': { required: 3, preferred: 4 },
          'Cross-functional Leadership': { required: 3, preferred: 4 },
          'Change Management': { required: 3, preferred: 4 }
        }
      }
    }
  },
  product: {
    roles: {
      'Associate Product Manager': {
        business: {
          'Market Research': { required: 2, preferred: 3 },
          'Competitive Analysis': { required: 2, preferred: 3 },
          'User Research': { required: 2, preferred: 3 },
          'Product Analytics': { required: 2, preferred: 3 }
        },
        technical: {
          'Data Analysis': { required: 2, preferred: 3 },
          'SQL': { required: 2, preferred: 3 },
          'Product Tools': { required: 2, preferred: 3 }
        },
        communication: {
          'Stakeholder Management': { required: 2, preferred: 3 },
          'Requirements Gathering': { required: 2, preferred: 3 },
          'Presentation Skills': { required: 2, preferred: 3 }
        }
      },
      'Product Manager': {
        business: {
          'Product Strategy': { required: 3, preferred: 4 },
          'Market Analysis': { required: 3, preferred: 4 },
          'User Experience Design': { required: 2, preferred: 3 },
          'Product Roadmapping': { required: 3, preferred: 4 },
          'Go-to-Market Strategy': { required: 2, preferred: 3 }
        },
        technical: {
          'Data Analysis': { required: 3, preferred: 4 },
          'A/B Testing': { required: 3, preferred: 4 },
          'APIs & Integrations': { required: 2, preferred: 3 }
        },
        leadership: {
          'Cross-functional Leadership': { required: 3, preferred: 4 },
          'Influence without Authority': { required: 3, preferred: 4 },
          'Decision Making': { required: 3, preferred: 4 }
        }
      }
    }
  },
  design: {
    roles: {
      'UX Designer': {
        technical: {
          'Design Tools (Figma, Sketch)': { required: 3, preferred: 4 },
          'Prototyping': { required: 3, preferred: 4 },
          'User Research Methods': { required: 3, preferred: 4 },
          'Information Architecture': { required: 2, preferred: 3 }
        },
        business: {
          'User-Centered Design': { required: 3, preferred: 4 },
          'Design Thinking': { required: 3, preferred: 4 },
          'Business Requirements': { required: 2, preferred: 3 }
        },
        communication: {
          'Design Presentation': { required: 3, preferred: 4 },
          'Stakeholder Collaboration': { required: 3, preferred: 4 },
          'Design Critique': { required: 2, preferred: 3 }
        }
      }
    }
  },
  data: {
    roles: {
      'Data Analyst': {
        technical: {
          'SQL': { required: 3, preferred: 4 },
          'Python/R': { required: 3, preferred: 4 },
          'Data Visualization': { required: 3, preferred: 4 },
          'Statistical Analysis': { required: 3, preferred: 4 },
          'Excel/Spreadsheets': { required: 3, preferred: 4 }
        },
        business: {
          'Business Intelligence': { required: 3, preferred: 4 },
          'KPI Development': { required: 2, preferred: 3 },
          'Data Storytelling': { required: 3, preferred: 4 }
        }
      },
      'Data Scientist': {
        technical: {
          'Machine Learning': { required: 3, preferred: 4 },
          'Deep Learning': { required: 2, preferred: 3 },
          'Statistical Modeling': { required: 3, preferred: 4 },
          'Big Data Technologies': { required: 2, preferred: 3 },
          'Cloud ML Platforms': { required: 2, preferred: 3 }
        },
        business: {
          'Experiment Design': { required: 3, preferred: 4 },
          'Business Problem Solving': { required: 3, preferred: 4 },
          'Product Metrics': { required: 3, preferred: 4 }
        }
      }
    }
  }
};

// Learning paths for skill development
export const LEARNING_PATHS = {
  'Programming Languages': {
    basic: ['Codecademy basics', 'FreeCodeCamp fundamentals'],
    intermediate: ['LeetCode practice', 'Build personal projects'],
    advanced: ['Contribute to open source', 'System design patterns'],
    expert: ['Create frameworks/libraries', 'Conference speaking']
  },
  'System Design': {
    basic: ['System Design Primer', 'Scalability basics'],
    intermediate: ['Design common systems', 'Load balancing concepts'],
    advanced: ['Microservices architecture', 'Distributed systems'],
    expert: ['Design large-scale systems', 'Architecture reviews']
  },
  'People Management': {
    basic: ['Management 101 course', 'One-on-one training'],
    intermediate: ['Performance management', 'Feedback skills'],
    advanced: ['Team scaling', 'Organizational design'],
    expert: ['Executive leadership', 'Culture building']
  }
  // Add more learning paths as needed
};

// Function to assess skill gap
export function assessSkillGap(currentSkills, targetRole, department) {
  const roleRequirements = COMPETENCY_MATRIX[department]?.roles[targetRole];
  if (!roleRequirements) {
    return { error: 'Role not found in competency matrix' };
  }

  const gaps = {};
  const strengths = {};
  const developmentAreas = {};

  // Assess each skill category
  Object.keys(roleRequirements).forEach(category => {
    gaps[category] = [];
    strengths[category] = [];
    developmentAreas[category] = [];

    Object.entries(roleRequirements[category]).forEach(([skill, requirements]) => {
      const currentLevel = currentSkills[skill] || 0;
      const requiredLevel = requirements.required;
      const preferredLevel = requirements.preferred;

      if (currentLevel < requiredLevel) {
        gaps[category].push({
          skill,
          currentLevel,
          requiredLevel,
          gap: requiredLevel - currentLevel,
          priority: 'critical'
        });
      } else if (currentLevel < preferredLevel) {
        developmentAreas[category].push({
          skill,
          currentLevel,
          preferredLevel,
          gap: preferredLevel - currentLevel,
          priority: 'recommended'
        });
      } else {
        strengths[category].push({
          skill,
          currentLevel,
          status: 'meets_expectations'
        });
      }
    });
  });

  return { gaps, strengths, developmentAreas };
}

// Function to generate personalized learning recommendations
export function generateLearningRecommendations(skillGaps, timeCommitment) {
  const recommendations = [];
  
  // Prioritize critical gaps first
  Object.entries(skillGaps.gaps).forEach(([category, skills]) => {
    skills.forEach(skillGap => {
      const learningPath = LEARNING_PATHS[skillGap.skill];
      if (learningPath) {
        const targetLevel = skillGap.requiredLevel;
        const currentLevel = skillGap.currentLevel;
        
        recommendations.push({
          skill: skillGap.skill,
          category,
          priority: skillGap.priority,
          currentLevel,
          targetLevel,
          estimatedTime: calculateLearningTime(skillGap.gap, timeCommitment),
          resources: getLearningResources(learningPath, currentLevel, targetLevel)
        });
      }
    });
  });

  return recommendations.sort((a, b) => {
    // Sort by priority (critical first) and then by impact
    if (a.priority === 'critical' && b.priority !== 'critical') return -1;
    if (b.priority === 'critical' && a.priority !== 'critical') return 1;
    return b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel);
  });
}

function calculateLearningTime(skillGap, timeCommitment) {
  const baseHours = skillGap * 20; // 20 hours per skill level
  const weeklyHours = {
    '1-2_hours': 1.5,
    '3-5_hours': 4,
    '6-10_hours': 8,
    'flexible': 5
  };
  
  const weeks = Math.ceil(baseHours / (weeklyHours[timeCommitment] || 4));
  return { weeks, totalHours: baseHours };
}

function getLearningResources(learningPath, currentLevel, targetLevel) {
  const resources = [];
  
  for (let level = currentLevel + 1; level <= targetLevel; level++) {
    const levelName = ['', 'basic', 'intermediate', 'advanced', 'expert'][level];
    if (learningPath[levelName]) {
      resources.push(...learningPath[levelName]);
    }
  }
  
  return resources;
}