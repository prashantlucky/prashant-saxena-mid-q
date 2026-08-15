import { ResumeData } from '../types';

export const DEFAULT_TECH_RESUME: ResumeData = {
  personalInfo: {
    fullName: 'Rahul Sharma',
    title: 'Senior Full Stack Software Engineer',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, Karnataka, India',
    linkedin: 'linkedin.com/in/rahulsharma-tech',
    github: 'github.com/rahulsharma-dev',
    website: 'rahulsharma.dev',
    summary:
      'Performance-driven Senior Software Engineer with 5+ years of experience designing, scaling, and architecting cloud-native web applications and microservices. Proven track record of reducing latency by 42% and driving 99.98% SLA across distributed enterprise systems.',
  },
  experiences: [
    {
      id: 'exp-1',
      role: 'Senior Full Stack Engineer',
      company: 'TechCorp Solutions India',
      location: 'Bangalore, India',
      startDate: 'Jan 2023',
      endDate: 'Present',
      current: true,
      bullets: [
        'Spearheaded the redesign of the core payment & checkout microservice using React 19, Node.js, and Redis, boosting transaction throughput by 3.5x.',
        'Architected real-time WebSocket communication channels serving over 450,000 daily active users with sub-50ms round-trip latency.',
        'Mentored a cross-functional team of 8 junior and mid-level developers in TypeScript best practices and automated CI/CD pipeline deployment.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Software Development Engineer II',
      company: 'Infosys Infotech Ltd',
      location: 'Hyderabad, India',
      startDate: 'Aug 2020',
      endDate: 'Dec 2022',
      current: false,
      bullets: [
        'Engineered responsive customer onboarding portals integrated with RESTful APIs, reducing candidate registration drop-offs by 28%.',
        'Implemented PostgreSQL database indexing, caching strategies, and connection pooling, shaving average query execution time from 1.8s to 120ms.',
        'Collaborated with product designers to implement accessibility (WCAG AA compliant) components across the enterprise design system.',
      ],
    },
    {
      id: 'exp-3',
      role: 'Junior Frontend Developer',
      company: 'AppVenture Startups',
      location: 'Pune, India',
      startDate: 'Jul 2019',
      endDate: 'Jul 2020',
      current: false,
      bullets: [
        'Built 14+ reusable React UI components with Tailwind CSS and Zustand state management.',
        'Integrated Google Analytics and Mixpanel telemetry tracking to monitor user engagement funnels.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'National Institute of Technology (NIT), Surathkal',
      location: 'Karnataka, India',
      startYear: '2015',
      endYear: '2019',
      scoreOrGpa: '8.8 / 10 CGPA (First Class with Distinction)',
      details: 'Department Rank 4 • Head of Open Source Tech Society',
    },
    {
      id: 'edu-2',
      degree: 'Senior Secondary Education (Class XII - CBSE)',
      institution: 'Delhi Public School, R.K. Puram',
      location: 'New Delhi, India',
      startYear: '2013',
      endYear: '2015',
      scoreOrGpa: '95.6% Aggregate in PCM with Computer Science',
    },
  ],
  skills: [
    {
      category: 'Languages & Frameworks',
      skills: ['TypeScript', 'JavaScript (ES6+)', 'React 19', 'Next.js', 'Node.js', 'Express', 'Python', 'Go', 'HTML5/CSS3'],
    },
    {
      category: 'Databases & Cloud',
      skills: ['PostgreSQL', 'MongoDB', 'Redis', 'AWS (EC2, S3, Lambda)', 'Docker', 'Kubernetes', 'Firebase', 'GraphQL'],
    },
    {
      category: 'Tools & Methodologies',
      skills: ['Git / GitHub Actions', 'REST APIs', 'Microservices', 'Agile / Scrum', 'Jest / Cypress', 'System Design'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Careermid AI Career Matcher & Job Portal',
      subtitle: 'Real-time Exam & Recruitment Analytics Platform',
      liveUrl: 'https://careermid.com',
      githubUrl: 'https://github.com/rahulsharma-dev/careermid',
      date: '2025 - 2026',
      bullets: [
        'Created an AI-driven recruitment and examination tracker handling 100,000+ real-time alerts for government and private aspirants.',
        'Integrated interactive code execution sandbox and live syllabus search algorithms.',
      ],
    },
    {
      id: 'proj-2',
      title: 'CloudScale Distributed Task Scheduler',
      subtitle: 'Fault-tolerant Distributed Message Queue',
      githubUrl: 'https://github.com/rahulsharma-dev/cloudscale',
      date: '2024',
      bullets: [
        'Developed a resilient worker queue in Go and Redis with automatic retries, backoff mechanisms, and dead-letter queue monitoring.',
      ],
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      year: '2024',
      credentialUrl: 'aws.amazon.com/verify/1029384',
    },
    {
      id: 'cert-2',
      title: 'Meta Certified Front-End Developer Professional',
      issuer: 'Meta / Coursera',
      year: '2023',
    },
  ],
  achievements: [
    'Winner of Smart India Hackathon (SIH) 2019 out of 1,200+ competing collegiate teams.',
    'Published technical article on High-Throughput Redis Caching on Dev.to with 40,000+ reads.',
    'Secured All India Rank (AIR) 1,420 in JEE Advanced out of 200,000+ candidates.',
  ],
  languages: ['English (Fluent)', 'Hindi (Native)', 'Kannada (Conversational)'],
};

export const DEFAULT_GOVT_RESUME: ResumeData = {
  personalInfo: {
    fullName: 'Ananya Verma',
    title: 'Assistant Section Officer / Govt Exam Aspirant',
    email: 'ananya.verma@example.com',
    phone: '+91 91234 56789',
    location: 'Lucknow, Uttar Pradesh, India',
    linkedin: 'linkedin.com/in/ananya-verma-official',
    summary:
      'Dedicated and analytical graduate with deep expertise in Public Administration, Indian Polity, Quantitative Aptitude, and Data Analysis. Qualified SSC CGL Tier-1 & Tier-2 with 99th percentile and demonstrated excellence in governance research and policy analysis.',
  },
  experiences: [
    {
      id: 'gexp-1',
      role: 'Research & Administrative Associate',
      company: 'Centre for Policy & Governance Studies',
      location: 'New Delhi, India',
      startDate: 'Jul 2023',
      endDate: 'Present',
      current: true,
      bullets: [
        'Analyzed state budget allocation datasets and drafted policy briefs for rural educational development schemes.',
        'Compiled statistical compliance records across 18 district welfare offices using Advanced MS Excel and SQL.',
        'Prepared executive summaries for parliamentary committee discussions on digital public infrastructure.',
      ],
    },
    {
      id: 'gexp-2',
      role: 'Graduate Trainee - Public Relations',
      company: 'UP State Handloom & Handicrafts Corp',
      location: 'Lucknow, India',
      startDate: 'Jun 2022',
      endDate: 'May 2023',
      current: false,
      bullets: [
        'Assisted in documentation, RTI compliance response drafting, and inter-departmental correspondence tracking.',
        'Coordinated digital database migration of 4,500+ artisan registry files.',
      ],
    },
  ],
  education: [
    {
      id: 'gedu-1',
      degree: 'Master of Arts (M.A.) in Public Administration',
      institution: 'University of Lucknow',
      location: 'Lucknow, UP',
      startYear: '2021',
      endYear: '2023',
      scoreOrGpa: '78.5% (University Gold Medalist)',
    },
    {
      id: 'gedu-2',
      degree: 'Bachelor of Arts (B.A. Hons) in Political Science & Economics',
      institution: 'Banaras Hindu University (BHU)',
      location: 'Varanasi, UP',
      startYear: '2018',
      endYear: '2021',
      scoreOrGpa: '8.4 / 10 CGPA (First Class)',
    },
  ],
  skills: [
    {
      category: 'Core Competencies',
      skills: ['Public Policy Analysis', 'Government Rules & Regulations', 'Drafting & Official Correspondence', 'RTI Compliance', 'General Studies'],
    },
    {
      category: 'Technical & Data Skills',
      skills: ['Advanced MS Excel (VLOOKUP, Pivot)', 'SQL Database Queries', 'SPSS Statistical Tool', 'MS PowerPoint', 'Hindi & English Typing'],
    },
  ],
  projects: [
    {
      id: 'gproj-1',
      title: 'Digital Governance Impact Study in Uttar Pradesh',
      subtitle: 'Independent Academic Dissertation',
      date: '2023',
      bullets: [
        'Surveyed 300+ rural citizens to evaluate Direct Benefit Transfer (DBT) efficiency, documenting a 35% reduction in grievance resolution turnaround time.',
      ],
    },
  ],
  certifications: [
    {
      id: 'gcert-1',
      title: 'CCC (Course on Computer Concepts) Certification - Grade A',
      issuer: 'NIELIT (Govt. of India)',
      year: '2022',
    },
    {
      id: 'gcert-2',
      title: 'Qualified UGC NET in Public Administration',
      issuer: 'National Testing Agency (NTA)',
      year: '2023',
    },
  ],
  achievements: [
    'Qualified SSC CGL 2024 Exam with All India Percentile of 99.2%.',
    'Awarded Governor Gold Medal for Academic Excellence at University of Lucknow Convocation.',
    'State Level Debate Championship Winner on "Constitutional Ethics in Modern India".',
  ],
  languages: ['English (Proficient)', 'Hindi (Fluent / Native)', 'Sanskrit (Basic)'],
};

export const DEFAULT_FRESHER_RESUME: ResumeData = {
  personalInfo: {
    fullName: 'Priya Patel',
    title: 'Junior Software Engineer / Computer Science Graduate',
    email: 'priya.patel.dev@example.com',
    phone: '+91 97890 12345',
    location: 'Ahmedabad, Gujarat, India',
    linkedin: 'linkedin.com/in/priyapatel-tech',
    github: 'github.com/priyapatel-dev',
    summary:
      'Enthusiastic and detail-oriented Computer Science Graduate with strong fundamentals in Data Structures, Algorithms, Object-Oriented Programming, and Web Development. Passionate about writing clean, maintainable code and solving real-world challenges.',
  },
  experiences: [
    {
      id: 'fexp-1',
      role: 'Software Engineering Intern',
      company: 'InnovateX Labs',
      location: 'Ahmedabad, India',
      startDate: 'Jan 2025',
      endDate: 'Jun 2025',
      current: false,
      bullets: [
        'Developed 5+ interactive dashboard modules in React, improving client analytics loading speeds by 30%.',
        'Wrote automated unit test suites in Jest achieving 88% code test coverage.',
      ],
    },
  ],
  education: [
    {
      id: 'fedu-1',
      degree: 'B.E. in Information Technology',
      institution: 'Gujarat Technological University (GTU)',
      location: 'Ahmedabad, India',
      startYear: '2021',
      endYear: '2025',
      scoreOrGpa: '8.65 / 10 CGPA',
      details: 'Relevant Coursework: Data Structures, DBMS, Operating Systems, Computer Networks',
    },
  ],
  skills: [
    {
      category: 'Programming & Web',
      skills: ['C++', 'Java', 'Python', 'JavaScript', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Databases & Tools',
      skills: ['MySQL', 'MongoDB', 'Git / GitHub', 'VS Code', 'Postman', 'Linux CLI'],
    },
  ],
  projects: [
    {
      id: 'fproj-1',
      title: 'Smart Campus Event Management Portal',
      subtitle: 'Full-Stack MERN Application',
      githubUrl: 'https://github.com/priyapatel-dev/campus-events',
      date: '2024',
      bullets: [
        'Built event registration system supporting 2,000+ student logins with JWT authentication and automated email tickets.',
      ],
    },
  ],
  certifications: [
    {
      id: 'fcert-1',
      title: 'Java Data Structures & Algorithms Specialization',
      issuer: 'Coursera / Stanford Online',
      year: '2024',
    },
  ],
  achievements: [
    'Solved 350+ LeetCode problems (Knight Badge - Top 10% global ranking).',
    'Finalist at Gujarat State Hackathon 2024.',
  ],
  languages: ['English', 'Hindi', 'Gujarati'],
};

/**
 * Intelligent Raw Text to Resume Parser
 * Parses pasted plain text from users into structured ResumeData
 */
export function parseRawResumeText(rawText: string): ResumeData {
  const lines = rawText.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);

  const parsed: ResumeData = {
    personalInfo: {
      fullName: 'Candidate Name',
      title: 'Professional Title',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      website: '',
      summary: '',
    },
    experiences: [],
    education: [],
    skills: [
      {
        category: 'Key Skills & Technologies',
        skills: [],
      },
    ],
    projects: [],
    certifications: [],
    achievements: [],
    languages: [],
  };

  if (lines.length === 0) return parsed;

  // Extract Email via regex
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) parsed.personalInfo.email = emailMatch[0];

  // Extract Phone via regex (Indian / International formats)
  const phoneMatch = rawText.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\+91[\s-]?\d{10}|\d{10}/);
  if (phoneMatch) parsed.personalInfo.phone = phoneMatch[0];

  // Extract LinkedIn & GitHub
  const linkedinMatch = rawText.match(/linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  if (linkedinMatch) parsed.personalInfo.linkedin = linkedinMatch[0];

  const githubMatch = rawText.match(/github\.com\/[a-zA-Z0-9_-]+/i);
  if (githubMatch) parsed.personalInfo.github = githubMatch[0];

  // First line is often the Candidate's Name
  if (lines[0] && !lines[0].includes('@') && !lines[0].match(/resume|curriculum/i)) {
    parsed.personalInfo.fullName = lines[0].replace(/^#+\s*/, '');
  }

  // Second line is often the Title
  if (lines[1] && !lines[1].includes('@') && !lines[1].includes('http') && lines[1].length < 60) {
    parsed.personalInfo.title = lines[1].replace(/^#+\s*/, '');
  }

  let currentSection = 'summary';
  const summaryLines: string[] = [];
  const skillItems: string[] = [];

  for (let i = 2; i < lines.length; i++) {
    const line = lines[i];
    const lower = line.toLowerCase();

    // Section headers detection
    if (lower.match(/^(summary|profile|about me|objective|professional summary)/i)) {
      currentSection = 'summary';
      continue;
    } else if (lower.match(/^(experience|work experience|employment history|work history|professional experience)/i)) {
      currentSection = 'experience';
      continue;
    } else if (lower.match(/^(education|academic background|academics|qualifications)/i)) {
      currentSection = 'education';
      continue;
    } else if (lower.match(/^(skills|technical skills|key skills|technologies|competencies)/i)) {
      currentSection = 'skills';
      continue;
    } else if (lower.match(/^(projects|personal projects|key projects|academic projects)/i)) {
      currentSection = 'projects';
      continue;
    } else if (lower.match(/^(certifications|certificates|licenses|courses)/i)) {
      currentSection = 'certifications';
      continue;
    } else if (lower.match(/^(achievements|honors|awards|key achievements)/i)) {
      currentSection = 'achievements';
      continue;
    } else if (lower.match(/^(languages|languages known)/i)) {
      currentSection = 'languages';
      continue;
    }

    // Process line based on current section
    if (currentSection === 'summary') {
      if (line.length > 10 && !line.includes('@')) {
        summaryLines.push(line);
      }
    } else if (currentSection === 'skills') {
      const parts = line.replace(/^[•\-\*]\s*/, '').split(/[,|•\t]/).map((s) => s.trim()).filter((s) => s.length > 1);
      parts.forEach((p) => skillItems.push(p));
    } else if (currentSection === 'experience') {
      if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')) {
        const lastExp = parsed.experiences[parsed.experiences.length - 1];
        if (lastExp) {
          lastExp.bullets.push(line.replace(/^[•\-\*]\s*/, ''));
        }
      } else {
        // Assume role/company line
        const roleParts = line.split(/[-|–@,]/).map((s) => s.trim());
        parsed.experiences.push({
          id: `exp-${Date.now()}-${parsed.experiences.length}`,
          role: roleParts[0] || line,
          company: roleParts[1] || 'Company Name',
          location: roleParts[2] || 'India',
          startDate: '2023',
          endDate: 'Present',
          current: true,
          bullets: [],
        });
      }
    } else if (currentSection === 'education') {
      const eduParts = line.split(/[-|–,]/).map((s) => s.trim());
      parsed.education.push({
        id: `edu-${Date.now()}-${parsed.education.length}`,
        degree: eduParts[0] || line,
        institution: eduParts[1] || 'University / Board',
        location: eduParts[2] || 'India',
        startYear: '2020',
        endYear: '2024',
        scoreOrGpa: eduParts[3] || 'First Class',
      });
    } else if (currentSection === 'projects') {
      if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')) {
        const lastProj = parsed.projects[parsed.projects.length - 1];
        if (lastProj) {
          lastProj.bullets.push(line.replace(/^[•\-\*]\s*/, ''));
        }
      } else {
        parsed.projects.push({
          id: `proj-${Date.now()}-${parsed.projects.length}`,
          title: line.replace(/^[•\-\*#]\s*/, ''),
          date: '2024',
          bullets: [],
        });
      }
    } else if (currentSection === 'certifications') {
      parsed.certifications.push({
        id: `cert-${Date.now()}-${parsed.certifications.length}`,
        title: line.replace(/^[•\-\*]\s*/, ''),
        issuer: 'Issuing Body',
        year: '2024',
      });
    } else if (currentSection === 'achievements') {
      parsed.achievements.push(line.replace(/^[•\-\*]\s*/, ''));
    } else if (currentSection === 'languages') {
      const langs = line.split(/[,|•\t]/).map((s) => s.trim()).filter((s) => s.length > 0);
      langs.forEach((l) => parsed.languages.push(l));
    }
  }

  if (summaryLines.length > 0) {
    parsed.personalInfo.summary = summaryLines.join(' ');
  }

  if (skillItems.length > 0) {
    parsed.skills = [
      {
        category: 'Skills & Proficiencies',
        skills: Array.from(new Set(skillItems)),
      },
    ];
  }

  // Fallbacks if some sections were not found in simple text
  if (parsed.experiences.length === 0) {
    parsed.experiences = DEFAULT_TECH_RESUME.experiences;
  }
  if (parsed.education.length === 0) {
    parsed.education = DEFAULT_TECH_RESUME.education;
  }
  if (parsed.skills.length === 0 || parsed.skills[0].skills.length === 0) {
    parsed.skills = DEFAULT_TECH_RESUME.skills;
  }

  return parsed;
}

/**
 * Generate formatted Markdown / Plain Text representation of the resume
 */
export function generateResumeMarkdown(resume: ResumeData): string {
  const p = resume.personalInfo;
  let md = `# ${p.fullName || 'Candidate Name'}\n`;
  md += `**${p.title || 'Professional'}**\n`;
  md += `${p.email ? `Email: ${p.email} | ` : ''}${p.phone ? `Phone: ${p.phone} | ` : ''}${p.location ? `Location: ${p.location}` : ''}\n`;
  if (p.linkedin || p.github || p.website) {
    md += `${p.linkedin ? `LinkedIn: ${p.linkedin} | ` : ''}${p.github ? `GitHub: ${p.github} | ` : ''}${p.website ? `Website: ${p.website}` : ''}\n`;
  }
  md += `\n---\n\n`;

  if (p.summary) {
    md += `## PROFESSIONAL SUMMARY\n${p.summary}\n\n`;
  }

  if (resume.experiences.length > 0) {
    md += `## WORK EXPERIENCE\n`;
    resume.experiences.forEach((exp) => {
      md += `### ${exp.role} - ${exp.company} (${exp.location})\n`;
      md += `*${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}*\n`;
      exp.bullets.forEach((b) => {
        md += `- ${b}\n`;
      });
      md += `\n`;
    });
  }

  if (resume.education.length > 0) {
    md += `## EDUCATION\n`;
    resume.education.forEach((edu) => {
      md += `### ${edu.degree}\n`;
      md += `**${edu.institution}**, ${edu.location} | *${edu.startYear} - ${edu.endYear}*\n`;
      if (edu.scoreOrGpa) md += `Score: ${edu.scoreOrGpa}\n`;
      if (edu.details) md += `${edu.details}\n`;
      md += `\n`;
    });
  }

  if (resume.skills.length > 0) {
    md += `## SKILLS & EXPERTISE\n`;
    resume.skills.forEach((cat) => {
      md += `**${cat.category}:** ${cat.skills.join(', ')}\n`;
    });
    md += `\n`;
  }

  if (resume.projects.length > 0) {
    md += `## PROJECTS\n`;
    resume.projects.forEach((proj) => {
      md += `### ${proj.title}${proj.date ? ` (${proj.date})` : ''}\n`;
      if (proj.subtitle) md += `*${proj.subtitle}*\n`;
      if (proj.liveUrl || proj.githubUrl) {
        md += `${proj.liveUrl ? `Live: ${proj.liveUrl} ` : ''}${proj.githubUrl ? `Code: ${proj.githubUrl}` : ''}\n`;
      }
      proj.bullets.forEach((b) => {
        md += `- ${b}\n`;
      });
      md += `\n`;
    });
  }

  if (resume.certifications.length > 0) {
    md += `## CERTIFICATIONS\n`;
    resume.certifications.forEach((c) => {
      md += `- **${c.title}** - ${c.issuer} (${c.year})\n`;
    });
    md += `\n`;
  }

  if (resume.achievements.length > 0) {
    md += `## ACHIEVEMENTS & HONORS\n`;
    resume.achievements.forEach((a) => {
      md += `- ${a}\n`;
    });
    md += `\n`;
  }

  if (resume.languages.length > 0) {
    md += `## LANGUAGES\n${resume.languages.join(' • ')}\n`;
  }

  return md;
}

/**
 * Calculate ATS Resume Health Score
 */
export function calculateAtsScore(resume: ResumeData): {
  score: number;
  level: 'Excellent' | 'Good' | 'Needs Improvement';
  checks: { name: string; passed: boolean; tip: string }[];
} {
  const p = resume.personalInfo;
  const checks = [
    {
      name: 'Contact Completeness',
      passed: !!(p.fullName && p.email && p.phone && p.location),
      tip: 'Ensure full name, phone number, email, and location are provided.',
    },
    {
      name: 'Professional Summary',
      passed: !!(p.summary && p.summary.length > 80),
      tip: 'Add a 2-4 sentence executive summary highlighting key strengths.',
    },
    {
      name: 'Work Experience Depth',
      passed: resume.experiences.length >= 2 && resume.experiences.some((e) => e.bullets.length >= 2),
      tip: 'List at least 2 roles with 2+ bullet points highlighting impact.',
    },
    {
      name: 'Action Verbs & Impact Metrics',
      passed: resume.experiences.some((e) =>
        e.bullets.some((b) => /\d+%|\d+x|₹|\$|increased|reduced|engineered|spearheaded/i.test(b))
      ),
      tip: 'Include quantifiable metrics (e.g., 30% faster, ₹10 Lakhs, 500k users).',
    },
    {
      name: 'Structured Technical Skills',
      passed: resume.skills.some((s) => s.skills.length >= 5),
      tip: 'List at least 5-8 relevant technical or domain skills.',
    },
    {
      name: 'Educational Credentials',
      passed: resume.education.length >= 1 && !!resume.education[0].degree,
      tip: 'Specify degree, college/institution, and passing year or grades.',
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  let level: 'Excellent' | 'Good' | 'Needs Improvement' = 'Needs Improvement';
  if (score >= 85) level = 'Excellent';
  else if (score >= 60) level = 'Good';

  return { score, level, checks };
}
