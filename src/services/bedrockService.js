// AWS Bedrock Service for AI-powered Career Analysis
// This service handles communication with AWS Bedrock for gap analysis and recommendations

import { assessSkillGap, generateLearningRecommendations, COMPETENCY_MATRIX } from './competencyMatrix.js';

// AWS Bedrock configuration
const BEDROCK_CONFIG = {
  region: process.env.REACT_APP_AWS_REGION || 'us-east-1',
  modelId: process.env.REACT_APP_BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0',
  endpoint: process.env.REACT_APP_BEDROCK_ENDPOINT
};

/**
 * Main function to analyse employee profile and generate career recommendations
 */
export async function analyseEmployeeProfile(formData) {
  try {
    // Step 1: Extract and normalise skills from employee input
    const extractedSkills = await extractSkillsFromProfile(formData);
    
    // Step 2: Perform competency-based gap analysis
    const gapAnalysis = assessSkillGap(extractedSkills, formData.targetRole, formData.department);
    
    // Step 3: Generate AI-powered insights and recommendations
    const aiInsights = await generateAIInsights(formData, gapAnalysis);
    
    // Step 4: Create personalised learning roadmap
    const learningRecommendations = generateLearningRecommendations(gapAnalysis, formData.timeCommitment);
    
    // Step 5: Calculate readiness score
    const readinessScore = calculateReadinessScore(gapAnalysis, formData);
    
    return {
      readinessScore,
      gapAnalysis,
      learningRecommendations,
      aiInsights,
      extractedSkills
    };
  } catch (error) {
    console.error('Error analysing employee profile:', error);
    throw new Error('Failed to analyse profile. Please try again.');
  }
}

/**
 * Use AI to extract and assess skills from employee's text responses
 */
async function extractSkillsFromProfile(formData) {
  const prompt = `
As an expert HR analyst, analyse this employee profile and extract their current skill levels on a scale of 0-4 (0=None, 1=Basic, 2=Intermediate, 3=Advanced, 4=Expert).

Employee Profile:
- Department: ${formData.department}
- Current Role: ${formData.currentRole} 
- Years at Company: ${formData.yearsAtCompany}
- Target Role: ${formData.targetRole}
- Responsibilities: ${formData.responsibilities.join(', ')}
- Tools & Technologies: ${formData.tools}
- Projects: ${formData.projects}
- Experience Level: ${formData.experience}
- Learning Goals: ${formData.learningGoals}

Please return a JSON object with skill assessments. Focus on these key areas:
- Programming Languages (if applicable)
- System Design
- Leadership skills
- Communication abilities
- Domain expertise
- Technical tools and frameworks mentioned

Example format:
{
  "Programming Languages": 3,
  "System Design": 2,
  "Leadership": 3,
  "Communication": 4,
  "Data Analysis": 2
}

Only include skills you can reasonably assess from the provided information. Be conservative in your estimates.
`;

  try {
    // In a real implementation, this would call AWS Bedrock
    const response = await callBedrockAPI(prompt);
    return parseSkillAssessment(response);
  } catch (error) {
    // Fallback to rule-based extraction for demo
    return extractSkillsRuleBased(formData);
  }
}

/**
 * Generate AI-powered insights about career development
 */
async function generateAIInsights(formData, gapAnalysis) {
  const prompt = `
As a senior career development consultant, provide personalised insights for this employee's career progression.

Employee Context:
- Name: ${formData.name}
- Department: ${formData.department}
- Current Role: ${formData.currentRole}
- Years at Company: ${formData.yearsAtCompany}
- Target Role: ${formData.targetRole}
- Career Path Preference: ${formData.careerPath}
- Time Commitment: ${formData.timeCommitment}

Gap Analysis Summary:
- Critical Skills Gaps: ${JSON.stringify(gapAnalysis.gaps)}
- Development Areas: ${JSON.stringify(gapAnalysis.developmentAreas)}
- Current Strengths: ${JSON.stringify(gapAnalysis.strengths)}

Please provide:
1. 3-4 key insights about their career readiness
2. Specific recommendations for their next 6 months
3. Potential obstacles and how to overcome them
4. Strategic advice for internal career advancement
5. Skills prioritization based on company needs

Format as JSON:
{
  "keyInsights": ["insight1", "insight2", "insight3"],
  "shortTermRecommendations": ["rec1", "rec2", "rec3"],
  "potentialObstacles": [{"obstacle": "desc", "solution": "how to overcome"}],
  "strategicAdvice": "paragraph of strategic guidance",
  "prioritySkills": ["skill1", "skill2", "skill3"]
}
`;

  try {
    const response = await callBedrockAPI(prompt);
    return parseAIInsights(response);
  } catch (error) {
    return generateFallbackInsights(formData, gapAnalysis);
  }
}

/**
 * Calculate overall readiness score for target role
 */
function calculateReadinessScore(gapAnalysis, formData) {
  if (gapAnalysis.error) return 0;

  let totalRequiredSkills = 0;
  let metRequirements = 0;
  let exceededRequirements = 0;

  // Count skills across all categories
  Object.values(gapAnalysis.gaps || {}).forEach(skills => {
    totalRequiredSkills += skills.length;
  });

  Object.values(gapAnalysis.strengths || {}).forEach(skills => {
    metRequirements += skills.length;
    totalRequiredSkills += skills.length;
  });

  Object.values(gapAnalysis.developmentAreas || {}).forEach(skills => {
    metRequirements += skills.length;
    totalRequiredSkills += skills.length;
    // Partial credit for meeting required but not preferred
    exceededRequirements += skills.length * 0.5;
  });

  if (totalRequiredSkills === 0) return 85; // Default for no gaps found

  const baseScore = (metRequirements / totalRequiredSkills) * 100;
  const bonusScore = (exceededRequirements / totalRequiredSkills) * 10;
  
  // Factor in experience at company
  const experienceBonus = Math.min(parseFloat(formData.yearsAtCompany || 0) * 2, 10);
  
  return Math.min(Math.round(baseScore + bonusScore + experienceBonus), 100);
}

/**
 * Mock AWS Bedrock API call
 * In production, this would use AWS SDK to call Bedrock
 */
async function callBedrockAPI(prompt) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For demo purposes, return mock responses
  // In production, this would be:
  /*
  const client = new BedrockClient({ region: BEDROCK_CONFIG.region });
  const command = new InvokeModelCommand({
    modelId: BEDROCK_CONFIG.modelId,
    body: JSON.stringify({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }]
    }),
    contentType: "application/json",
    accept: "application/json"
  });
  
  const response = await client.send(command);
  return JSON.parse(response.body);
  */
  
  throw new Error('API simulation - using fallback');
}

/**
 * Rule-based skill extraction as fallback
 */
function extractSkillsRuleBased(formData) {
  const skills = {};
  
  // Extract from tools & technologies
  const tools = formData.tools?.toLowerCase() || '';
  const responsibilities = formData.responsibilities || [];
  
  // Programming languages
  if (tools.includes('python')) skills['Programming Languages'] = 3;
  else if (tools.includes('javascript') || tools.includes('java')) skills['Programming Languages'] = 2;
  else if (tools.includes('sql')) skills['Programming Languages'] = 1;
  
  // Leadership skills based on responsibilities
  const leadershipKeywords = ['leadership', 'management', 'mentoring', 'team'];
  const hasLeadership = responsibilities.some(r => 
    leadershipKeywords.some(keyword => r.toLowerCase().includes(keyword))
  );
  if (hasLeadership) skills['Leadership'] = 3;
  
  // Technical skills
  if (tools.includes('aws') || tools.includes('cloud')) skills['Cloud Platforms'] = 2;
  if (tools.includes('docker')) skills['DevOps & Infrastructure'] = 2;
  if (tools.includes('git')) skills['Version Control (Git)'] = 3;
  
  // Communication (default based on role level)
  const experience = formData.experience || '';
  if (experience.includes('5+') || experience.includes('senior')) {
    skills['Communication'] = 4;
  } else {
    skills['Communication'] = 3;
  }
  
  return skills;
}

/**
 * Parse AI skill assessment response
 */
function parseSkillAssessment(response) {
  try {
    // Extract JSON from response text
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error('Failed to parse skill assessment:', error);
  }
  return {};
}

/**
 * Parse AI insights response
 */
function parseAIInsights(response) {
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error('Failed to parse AI insights:', error);
  }
  return generateFallbackInsights();
}

/**
 * Generate fallback insights when AI is unavailable
 */
function generateFallbackInsights(formData, gapAnalysis) {
  return {
    keyInsights: [
      `Based on your ${formData.yearsAtCompany} years at the company, you have strong institutional knowledge`,
      "Your current role provides a solid foundation for the target position",
      "Focus on technical skills development to bridge key gaps",
      "Leverage internal mentorship opportunities for faster growth"
    ],
    shortTermRecommendations: [
      "Identify 2-3 critical skills to focus on in the next 90 days",
      "Schedule regular one-on-ones with your manager about career goals",
      "Find an internal mentor in your target role",
      "Start a visible project that demonstrates your target role capabilities"
    ],
    potentialObstacles: [
      {
        obstacle: "Limited time for skill development",
        solution: "Block dedicated learning time weekly and communicate with your manager"
      },
      {
        obstacle: "Lack of exposure to target role responsibilities",
        solution: "Volunteer for cross-functional projects and shadow senior colleagues"
      }
    ],
    strategicAdvice: "Your career progression looks promising with focused effort on skill development. Leverage your company tenure and existing relationships to accelerate growth. Consider internal transfers or rotations to gain exposure to your target role.",
    prioritySkills: extractPrioritySkills(gapAnalysis)
  };
}

/**
 * Extract priority skills from gap analysis
 */
function extractPrioritySkills(gapAnalysis) {
  const prioritySkills = [];
  
  // Get critical skills first
  Object.values(gapAnalysis.gaps || {}).forEach(skills => {
    skills.forEach(skill => {
      if (skill.priority === 'critical') {
        prioritySkills.push(skill.skill);
      }
    });
  });
  
  // Add high-impact development areas
  Object.values(gapAnalysis.developmentAreas || {}).forEach(skills => {
    skills.slice(0, 2).forEach(skill => { // Top 2 per category
      prioritySkills.push(skill.skill);
    });
  });
  
  return prioritySkills.slice(0, 5); // Top 5 priority skills
}

/**
 * Generate career coaching chat response using AI
 */
export async function generateChatResponse(message, analysisData) {
  const prompt = `
You are an expert internal career coach helping an employee with their career development. 

Employee Context:
${analysisData ? `- Analysis Data: ${JSON.stringify(analysisData)}` : '- No analysis data available yet'}

Employee Question: "${message}"

Provide a helpful, specific, and actionable response. Focus on:
- Internal career development opportunities
- Skill building within the company context
- Leveraging company resources and relationships
- Practical next steps they can take

Keep response conversational but professional. Limit to 150-200 words.
`;

  try {
    const response = await callBedrockAPI(prompt);
    return parseTextResponse(response);
  } catch (error) {
    return generateFallbackChatResponse(message, analysisData);
  }
}

function parseTextResponse(response) {
  // Extract clean text response from API response
  return response.content || response.message || response.text || 'I apologize, but I encountered an issue processing your request.';
}

function generateFallbackChatResponse(message, analysisData) {
  const msg = message.toLowerCase();
  
  if (msg.includes('focus') || msg.includes('priority')) {
    return "Based on your profile analysis, I recommend focusing on the skills with the biggest impact on your target role. Start with the 'critical' gaps first, as these are essential requirements. Typically, technical skills like system design or specific programming frameworks can be developed through hands-on projects, whilst leadership skills benefit from mentorship and cross-team collaboration opportunities.";
  }
  
  if (msg.includes('learn') || msg.includes('develop')) {
    return "For effective skill development within our company, I suggest the 70-20-10 approach: 70% hands-on project work, 20% learning from others (mentorship, shadowing), and 10% formal training. Look for stretch assignments in your current role, volunteer for cross-functional projects, and establish regular mentoring relationships with colleagues in your target position.";
  }
  
  if (msg.includes('timeline') || msg.includes('time')) {
    return "Career progression timelines vary, but with focused effort, you can typically see meaningful progress in 6-12 months. Critical skills usually take 2-3 months of dedicated practice, whilst advanced competencies may require 6+ months. The key is consistent progress and demonstrating growth through visible projects and expanded responsibilities.";
  }
  
  return "I'm here to help with your career development! You can ask me about skill prioritization, learning strategies, internal opportunities, networking within the company, or any specific career-related challenges you're facing. What would you like to focus on?";
}

export { BEDROCK_CONFIG };