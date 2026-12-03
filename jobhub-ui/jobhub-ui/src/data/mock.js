/**
 * Mock data used while an endpoint in src/lib/endpoints.js is still empty.
 * The SHAPE of each object here is what the UI expects your API to return
 * (field names are what the components read — rename in one place if your DTOs differ).
 */

export const recommendedJobs = [
  {
    "logo": "V",
    "title": "Senior Frontend Engineer",
    "match": "96% Match",
    "company": "Vercel",
    "locationIcon": "location_on",
    "location": "San Francisco, CA (Hybrid)",
    "salary": "$185k – $220k",
    "id": 1
  },
  {
    "logo": "L",
    "title": "Staff Product Engineer",
    "match": "92% Match",
    "company": "Linear",
    "locationIcon": "public",
    "location": "Remote (US)",
    "salary": "$195k – $240k",
    "id": 2
  },
  {
    "logo": "R",
    "title": "Principal UI Architect",
    "match": "89% Match",
    "company": "Raycast",
    "locationIcon": "location_on",
    "location": "London / Remote",
    "salary": "$175k – $210k",
    "id": 3
  }
]

export const candidateDashboard = {
  "firstName": "Alex",
  "stats": {
    "applications": 12,
    "applicationsNote": "+2 this week",
    "interviews": 3,
    "interviewsNote": "Next: Tomorrow",
    "shortlisted": 4,
    "shortlistedNote": "33% rate",
    "saved": 8,
    "savedNote": "2 closing soon"
  },
  "pipeline": [
    {
      "label": "Applied",
      "count": "12"
    },
    {
      "label": "Under Review",
      "count": "5"
    },
    {
      "label": "Shortlisted",
      "count": "4"
    },
    {
      "label": "Interview",
      "count": "3"
    },
    {
      "label": "Selected",
      "count": "1"
    }
  ],
  "activity": [
    {
      "text": "Interview scheduled with",
      "company": "Vercel",
      "meta": "Technical Round • 2h ago"
    },
    {
      "text": "Application shortlisted at",
      "company": "Linear",
      "meta": "Staff Product Engineer • Yesterday"
    },
    {
      "text": "Resume viewed by",
      "company": "Raycast",
      "meta": "Principal UI Architect • 3d ago"
    }
  ]
}

export const companyProfile = {
  "name": "Linear",
  "website": "https://linear.app",
  "industry": "Developer Tools & SaaS",
  "size": "51-200 employees",
  "location": "San Francisco, CA • Remote",
  "description": "Linear is a purpose-built tool for planning and building products. We streamline issues, projects, and roadmaps for high-velocity software teams, crafting software with uncompromising speed, precision, and design craft."
}

export const applications = [
  {
    "logo": "L",
    "role": "Staff Frontend Engineer",
    "date": "Oct 14, 2024",
    "status": "Selected",
    "id": 1,
    "company": "Linear",
    "location": "San Francisco / Remote",
    "note": "Offer extended — compensation review scheduled for Oct 28."
  },
  {
    "logo": "A",
    "role": "Product Engineer, Claude",
    "date": "Oct 18, 2024",
    "status": "Interview",
    "id": 2,
    "company": "Anthropic",
    "location": "San Francisco, CA",
    "note": "Final technical architecture round scheduled with the Claude Web team."
  },
  {
    "logo": "V",
    "role": "Senior Design Engineer",
    "date": "Oct 20, 2024",
    "status": "Shortlisted",
    "id": 3,
    "company": "Vercel",
    "location": "Remote",
    "note": "Portfolio & Next.js OSS contributions reviewed. Awaiting hiring manager sync."
  },
  {
    "logo": "S",
    "role": "Full Stack Engineer, Billing",
    "date": "Oct 22, 2024",
    "status": "Under Review",
    "id": 4,
    "company": "Stripe",
    "location": "Seattle, WA",
    "note": "Application is currently with the Billing Infrastructure recruiting team."
  },
  {
    "logo": "R",
    "role": "macOS & Web Platform Engineer",
    "date": "Oct 24, 2024",
    "status": "Interview",
    "id": 5,
    "company": "Raycast",
    "location": "London / Remote",
    "note": "Introductory pairing session with Thomas Paul Mann scheduled."
  },
  {
    "logo": "S",
    "role": "Developer Experience Engineer",
    "date": "Oct 26, 2024",
    "status": "Applied",
    "id": 6,
    "company": "Supabase",
    "location": "Remote",
    "note": "Application submitted via JOBHUB AI. Resume tailored for Postgres & Edge Functions."
  }
]

export const candidateProfile = {
  "name": "Alex Rivera",
  "badge": "Open to Staff+",
  "headline": "Senior Distributed Systems Engineer",
  "location": "San Francisco, CA",
  "email": "alex.rivera@jobhub.ai",
  "github": "github.com/arivera-sys",
  "linkedin": "linkedin.com/in/alexrivera",
  "about": "Systems architect with 8+ years of experience designing fault-tolerant, low-latency distributed infrastructure at scale. Specialized in consensus protocols, high-throughput event streaming, and Rust-based storage engines. Passionate about developer ergonomics, observability, and mentoring engineering teams through zero-downtime migrations.",
  "completion": 85,
  "updated": "Updated 2d ago",
  "education": {
    "school": "University of California, Berkeley",
    "degree": "B.S. in Electrical Engineering & Computer Sciences (EECS)",
    "period": "2014 – 2018"
  },
  "experience": [
    {
      "role": "Staff Infrastructure Engineer",
      "company": "Stripe",
      "period": "2022 – Present",
      "summary": "Architected a multi-region ledger replication pipeline in Rust and PostgreSQL, reducing p99 write latency by 42% while sustaining 180k+ TPS during peak global traffic.",
      "id": 1
    },
    {
      "role": "Senior Distributed Systems Engineer",
      "company": "Datadog",
      "period": "2019 – 2022",
      "summary": "Led the core metrics ingestion team; redesigned Kubernetes autoscaling controllers and sharded Kafka consumers to cut cloud compute spend by $1.4M annually.",
      "id": 2
    },
    {
      "role": "Software Engineer, Edge Runtime",
      "company": "Cloudflare",
      "period": "2018 – 2019",
      "summary": "Built TypeScript & WebAssembly isolation sandboxes for serverless edge workers across 200+ global PoPs with sub-5ms cold starts.",
      "id": 3
    }
  ],
  "skills": [
    {
      "name": "Rust"
    },
    {
      "name": "TypeScript"
    },
    {
      "name": "Distributed Systems"
    },
    {
      "name": "React"
    },
    {
      "name": "PostgreSQL"
    },
    {
      "name": "Kubernetes"
    }
  ]
}

export const currentResume = {
  "fileName": "Alex_Rivera_Resume_2025.pdf",
  "meta": "Uploaded Oct 24, 2025 • 1.2 MB"
}

export const chatSeed = [
  {
    "role": "user",
    "text": "I'm looking for backend developer roles. I know Java and Spring Boot."
  },
  {
    "role": "assistant",
    "text": "I can help you explore relevant opportunities and understand which skills employers are looking for.",
    "jobs": [
      {
        "company": "Stripe",
        "title": "Senior Backend Engineer",
        "match": "96% Match",
        "location": "San Francisco / Remote",
        "skills": "Java, Distributed Systems"
      },
      {
        "company": "Linear",
        "title": "Platform Engineer",
        "match": "92% Match",
        "location": "Remote",
        "skills": "Spring Boot, High-Throughput APIs"
      }
    ]
  }
]

export const chatHistory = [
  {
    "icon": "chat_bubble",
    "title": "Backend Developer Roles",
    "id": 1
  },
  {
    "icon": "description",
    "title": "Linear Sync Engine JD Analysis",
    "id": 2
  },
  {
    "icon": "analytics",
    "title": "Distributed Systems Skill Gap",
    "id": 3
  },
  {
    "icon": "payments",
    "title": "Staff Engineer Compensation",
    "id": 4
  }
]

export const chatPrompts = [
  {
    "label": "Find backend developer jobs"
  },
  {
    "label": "Help me understand a job description"
  },
  {
    "label": "What skills should I improve?"
  },
  {
    "label": "Explore jobs matching my profile"
  }
]

export const registerRoles = [
  {
    "icon": "person",
    "title": "Candidate",
    "blurb": "Find roles & intel",
    "value": "candidate"
  },
  {
    "icon": "corporate_fare",
    "title": "Recruiter",
    "blurb": "Source & hire talent",
    "value": "recruiter"
  }
]

export const companies = [
  {
    "logo": "A\\",
    "industry": "AI & ML",
    "name": "Anthropic",
    "location": "San Francisco, CA",
    "id": 1,
    "openPositions": 28
  },
  {
    "logo": "LN",
    "industry": "Productivity",
    "name": "Linear",
    "location": "San Francisco, CA (Remote)",
    "id": 2,
    "openPositions": 11
  },
  {
    "logo": "▲",
    "industry": "Developer Tools",
    "name": "Vercel",
    "location": "San Francisco, CA",
    "id": 3,
    "openPositions": 19
  },
  {
    "logo": "ST",
    "industry": "Fintech",
    "name": "Stripe",
    "location": "San Francisco, CA / Dublin",
    "id": 4,
    "openPositions": 34
  },
  {
    "logo": "RC",
    "industry": "Productivity",
    "name": "Raycast",
    "location": "London, UK (Remote)",
    "id": 5,
    "openPositions": 7
  },
  {
    "logo": "SB",
    "industry": "Developer Tools",
    "name": "Supabase",
    "location": "Singapore (Remote)",
    "id": 6,
    "openPositions": 14
  },
  {
    "logo": "SC",
    "industry": "AI & ML",
    "name": "Scale AI",
    "location": "San Francisco, CA",
    "id": 7,
    "openPositions": 22
  },
  {
    "logo": "RS",
    "industry": "Developer Tools",
    "name": "Resend",
    "location": "San Francisco, CA (Remote)",
    "id": 8,
    "openPositions": 5
  },
  {
    "logo": "LM",
    "industry": "Productivity",
    "name": "Loom",
    "location": "San Francisco, CA",
    "id": 9,
    "openPositions": 12
  }
]

export const recruiterDashboard = {
  "stats": [
    {
      "label": "Active Jobs",
      "icon": "work_outline",
      "value": "12",
      "note": "+2 this wk"
    },
    {
      "label": "Total Applications",
      "icon": "inbox",
      "value": "348",
      "note": "+18.4%"
    },
    {
      "label": "Shortlisted",
      "icon": "auto_awesome",
      "value": "42",
      "note": "12.1% rate"
    },
    {
      "label": "Interviews",
      "icon": "calendar_today",
      "value": "18",
      "note": "6 today"
    },
    {
      "label": "Hires",
      "icon": "verified",
      "value": "6",
      "note": "Q2 Goal: 8"
    }
  ],
  "byJob": [
    {
      "name": "Staff Frontend Engineer",
      "count": "112"
    },
    {
      "name": "Senior Systems Engineer",
      "count": "94"
    },
    {
      "name": "Product Designer",
      "count": "82"
    },
    {
      "name": "AI/ML Engineer",
      "count": "60"
    }
  ],
  "topCandidates": [
    {
      "initials": "EL",
      "name": "Elena Rostova",
      "headline": "Principal UI Architect • ex-Vercel",
      "match": "96% Match",
      "job": "Staff Frontend Engineer",
      "status": "Shortlisted",
      "id": 1
    },
    {
      "initials": "MK",
      "name": "Marcus Vance",
      "headline": "Distributed Systems • Rust / Go",
      "match": "94% Match",
      "job": "Senior Systems Engineer",
      "status": "Interview",
      "id": 2
    },
    {
      "initials": "AK",
      "name": "Aisha Khan",
      "headline": "Design Systems Lead • Figma",
      "match": "91% Match",
      "job": "Product Designer",
      "status": "Under Review",
      "id": 3
    },
    {
      "initials": "DL",
      "name": "David Lin",
      "headline": "LLM Inference & CUDA Specialist",
      "match": "89% Match",
      "job": "AI/ML Engineer",
      "status": "Shortlisted",
      "id": 4
    }
  ],
  "ranges": [
    {
      "label": "30 Days",
      "key": "30d"
    },
    {
      "label": "14 Days",
      "key": "14d"
    },
    {
      "label": "7 Days",
      "key": "7d"
    }
  ],
  "trends": {
    "30d": [
      {
        "label": "Day 1",
        "value": 7
      },
      {
        "label": "Day 7",
        "value": 14
      },
      {
        "label": "Day 14",
        "value": 19
      },
      {
        "label": "Day 21",
        "value": 27
      },
      {
        "label": "Day 26",
        "value": 34
      },
      {
        "label": "Today",
        "value": 38
      }
    ],
    "14d": [
      {
        "label": "14 days ago",
        "value": 10
      },
      {
        "label": "Day 3",
        "value": 14
      },
      {
        "label": "Day 6",
        "value": 13
      },
      {
        "label": "Day 9",
        "value": 19
      },
      {
        "label": "Day 12",
        "value": 23
      },
      {
        "label": "Today",
        "value": 25
      }
    ],
    "7d": [
      {
        "label": "7 days ago",
        "value": 9
      },
      {
        "label": "Day 2",
        "value": 12
      },
      {
        "label": "Day 3",
        "value": 10
      },
      {
        "label": "Day 4",
        "value": 16
      },
      {
        "label": "Day 5",
        "value": 19
      },
      {
        "label": "Today",
        "value": 22
      }
    ]
  }
}

export const myJobs = [
  {
    "id": 1,
    "title": "Staff Frontend Engineer",
    "team": "Core Platform",
    "salary": "$210k–$245k",
    "location": "San Francisco, CA (Hybrid)",
    "type": "Full-time",
    "applications": 64,
    "newApplications": 12,
    "status": "Active",
    "posted": "Oct 14, 2024"
  },
  {
    "id": 2,
    "title": "Senior Systems Engineer",
    "team": "Infrastructure",
    "salary": "$195k–$230k",
    "location": "Remote (US/EU)",
    "type": "Full-time",
    "applications": 48,
    "newApplications": 5,
    "status": "Active",
    "posted": "Oct 11, 2024"
  },
  {
    "id": 3,
    "title": "Staff Product Designer",
    "team": "Design Systems",
    "salary": "$190k–$225k",
    "location": "New York, NY (Hybrid)",
    "type": "Full-time",
    "applications": 82,
    "newApplications": 18,
    "status": "Active",
    "posted": "Oct 08, 2024"
  },
  {
    "id": 4,
    "title": "AI/ML Engineer",
    "team": "Applied Intelligence",
    "salary": "$220k–$260k",
    "location": "San Francisco, CA (On-site)",
    "type": "Full-time",
    "applications": 0,
    "newApplications": 0,
    "status": "Draft",
    "posted": "Oct 05, 2024"
  },
  {
    "id": 5,
    "title": "Product Manager",
    "team": "Growth & Enterprise",
    "salary": "$175k–$205k",
    "location": "Remote (US)",
    "type": "Full-time",
    "applications": 90,
    "newApplications": 9,
    "status": "Active",
    "posted": "Sep 29, 2024"
  },
  {
    "id": 6,
    "title": "Technical Recruiter",
    "team": "Talent Acquisition",
    "salary": "£85k–£105k",
    "location": "London, UK (Hybrid)",
    "type": "Contract",
    "applications": 19,
    "newApplications": 0,
    "status": "Closed",
    "posted": "Sep 18, 2024"
  }
]

export const recruiterApplications = [
  {
    "initials": "ER",
    "name": "Elena Rostova",
    "headline": "Principal Distributed Systems Engineer at Stripe",
    "job": "Senior Systems Engineer",
    "location": "San Francisco • Remote",
    "applied": "Oct 24, 2024",
    "status": "Shortlisted",
    "id": 1,
    "score": 96
  },
  {
    "initials": "MV",
    "name": "Marcus Vance",
    "headline": "Staff Product Designer • Ex-Figma, Vercel",
    "job": "Staff Product Designer",
    "location": "New York • Hybrid",
    "applied": "Oct 23, 2024",
    "status": "Interview",
    "id": 2,
    "score": 94
  },
  {
    "initials": "AT",
    "name": "Dr. Aris Thorne",
    "headline": "ML Research Scientist, LLM Alignment & Inference",
    "job": "AI Research Scientist",
    "location": "London • On-site",
    "applied": "Oct 21, 2024",
    "status": "Selected",
    "id": 3,
    "score": 98
  },
  {
    "initials": "ST",
    "name": "Sora Takahashi",
    "headline": "Senior Frontend Engineer • WebGL & Design Systems",
    "job": "Frontend Architect",
    "location": "Remote • Global",
    "applied": "Oct 20, 2024",
    "status": "Under Review",
    "id": 4,
    "score": 89
  },
  {
    "initials": "LO",
    "name": "Liam O'Connor",
    "headline": "Rust & Go Infrastructure Engineer",
    "job": "Senior Systems Engineer",
    "location": "San Francisco • Remote",
    "applied": "Oct 19, 2024",
    "status": "Applied",
    "id": 5,
    "score": 85
  },
  {
    "initials": "NA",
    "name": "Nadia Al-Mansoor",
    "headline": "Product Designer • Enterprise SaaS",
    "job": "Staff Product Designer",
    "location": "New York • Hybrid",
    "applied": "Oct 16, 2024",
    "status": "Rejected",
    "id": 6,
    "score": 74
  }
]

export const candidates = [
  {
    "id": 1,
    "name": "Elena Rostova",
    "title": "Staff Frontend Architect",
    "avatar": "https://lh3.googleusercontent.com/aida-public/AB6AXuAgvJU9wNK1aNIHULwa1DOoIhnkdDYMvRWVVwAEj8rSsyeHhX6IZDiBmREAmIRmYnqQMynWQhorRWbIylEo0E3wmn5oDfMzy1YAy4QQgDwecRJ1liHmWTOxSYQcT6ST8iO-j5bf_7jUTZgprE_UWKUpV7sbPZD4GbhMpXZw9FRKH6FY4ESq0Pz5w7ZzgwiYNRlJkVGruOKhQ_N1AK8f4lLz6S6Vm9ek6BtFkmWK3tmi",
    "initials": null,
    "score": 96,
    "meta": "9+ yrs • San Francisco, CA",
    "skills": [
      "React",
      "TypeScript",
      "Next.js",
      "Design Systems"
    ],
    "availability": "Available immediately",
    "tags": "frontend react typescript nextjs design systems"
  },
  {
    "id": 2,
    "name": "Marcus Vance",
    "title": "Principal ML Engineer",
    "avatar": null,
    "initials": "MV",
    "score": 95,
    "meta": "8+ yrs • New York, NY",
    "skills": [
      "PyTorch",
      "LLMs",
      "Python",
      "Kubernetes"
    ],
    "availability": "2 weeks notice",
    "tags": "ai python pytorch llm distributed systems"
  },
  {
    "id": 3,
    "name": "Sora Takahashi",
    "title": "Lead Product Designer",
    "avatar": "https://lh3.googleusercontent.com/aida-public/AB6AXuDiOLDzVrmp508DIfBEJvO-Hdl1OZV-EHGbbhoAi8G4QEfD6sJ9NFh2385RxtYG2ZAQZ5-1b3eGzZmRUE_5HAcPePG4hX4UoNc9yn5XuNiIcRviOGBIN4-mUy6R0oz7i52Yds6DXDDzmQrjlja3dAGCO2zs9dopeBT9sZLCkCSUksr-59NJb0Bkt-4VW48NDZXN4kaPNaTVp-lh2T2vDqNbeaatQ2hp6No3KDTVUryK",
    "initials": null,
    "score": 93,
    "meta": "7+ yrs • Seattle, WA",
    "skills": [
      "Figma",
      "Design Systems",
      "Prototyping"
    ],
    "availability": "Open to remote",
    "tags": "frontend design figma tailwind"
  },
  {
    "id": 4,
    "name": "Devon Brooks",
    "title": "Senior Systems Engineer",
    "avatar": null,
    "initials": "DB",
    "score": 91,
    "meta": "6+ yrs • Austin, TX",
    "skills": [
      "Rust",
      "Go",
      "gRPC",
      "PostgreSQL"
    ],
    "availability": "Available immediately",
    "tags": "backend rust go distributed"
  },
  {
    "id": 5,
    "name": "Priya Nair",
    "title": "Staff AI Engineer",
    "avatar": "https://lh3.googleusercontent.com/aida-public/AB6AXuCUdI-XSg3LHN9TrvHUPXbMXrwxSi3ufbyM2mio3R2I_LnrWITGSUqln6Lyvxdz_G9KgSbVUDzadwJm4-qu8nk6lDcVz56rxdl-pHicG99PeLj4uieTGFiiyc3FcX2MhHxCOEfa-VQozKflGAvwjD_7S_I8tmRyToWjHEWZkPQ0laB4ts_Wr_6T0Mkj90St-E62xyUmbhEp1MwGbzULABvzz_CT18UwG6GTnK4JSz0Q",
    "initials": null,
    "score": 97,
    "meta": "10+ yrs • Boston, MA",
    "skills": [
      "Python",
      "RAG",
      "LangChain",
      "Vector DBs"
    ],
    "availability": "1 month notice",
    "tags": "ai python rag langchain"
  },
  {
    "id": 6,
    "name": "Julian Mercer",
    "title": "Senior Fullstack Engineer",
    "avatar": null,
    "initials": "JM",
    "score": 89,
    "meta": "5+ yrs • Chicago, IL",
    "skills": [
      "TypeScript",
      "GraphQL",
      "Node.js"
    ],
    "availability": "2 weeks notice",
    "tags": "frontend fullstack typescript graphql"
  }
]

export const analyticsByRange = {
  "7d": {
    "metrics": [
      {
        "label": "Active Jobs",
        "icon": "work",
        "value": "12",
        "note": "+2"
      },
      {
        "label": "Total Applications",
        "icon": "description",
        "value": "94",
        "note": "+18.4%"
      },
      {
        "label": "Shortlisted",
        "icon": "star",
        "value": "14",
        "note": "12.1%"
      },
      {
        "label": "Interviews",
        "icon": "forum",
        "value": "6",
        "note": "+4"
      },
      {
        "label": "Hires",
        "icon": "verified",
        "value": "2",
        "note": "1.7%"
      }
    ],
    "peak": "19 / day",
    "series": [
      8,
      18,
      26,
      15,
      28,
      30
    ],
    "topJobs": [
      {
        "name": "Staff Frontend Engineer",
        "count": "30"
      },
      {
        "name": "Senior AI Systems Engineer",
        "count": "23"
      },
      {
        "name": "Product Designer, Design Systems",
        "count": "17"
      },
      {
        "name": "Backend Infrastructure Lead",
        "count": "14"
      },
      {
        "name": "Developer Advocate",
        "count": "9"
      }
    ],
    "funnel": [
      {
        "label": "Applied",
        "count": "39"
      },
      {
        "label": "Under Review",
        "count": "23"
      },
      {
        "label": "Shortlisted",
        "count": "11"
      },
      {
        "label": "Interview",
        "count": "5"
      },
      {
        "label": "Selected",
        "count": "2"
      },
      {
        "label": "Rejected",
        "count": "14"
      }
    ]
  },
  "30d": {
    "metrics": [
      {
        "label": "Active Jobs",
        "icon": "work",
        "value": "12",
        "note": "+2"
      },
      {
        "label": "Total Applications",
        "icon": "description",
        "value": "348",
        "note": "+18.4%"
      },
      {
        "label": "Shortlisted",
        "icon": "star",
        "value": "42",
        "note": "12.1%"
      },
      {
        "label": "Interviews",
        "icon": "forum",
        "value": "18",
        "note": "+4"
      },
      {
        "label": "Hires",
        "icon": "verified",
        "value": "6",
        "note": "1.7%"
      }
    ],
    "peak": "24 / day",
    "series": [
      25,
      60,
      95,
      125,
      145,
      155
    ],
    "topJobs": [
      {
        "name": "Staff Frontend Engineer",
        "count": "112"
      },
      {
        "name": "Senior AI Systems Engineer",
        "count": "86"
      },
      {
        "name": "Product Designer, Design Systems",
        "count": "64"
      },
      {
        "name": "Backend Infrastructure Lead",
        "count": "52"
      },
      {
        "name": "Developer Advocate",
        "count": "34"
      }
    ],
    "funnel": [
      {
        "label": "Applied",
        "count": "146"
      },
      {
        "label": "Under Review",
        "count": "84"
      },
      {
        "label": "Shortlisted",
        "count": "42"
      },
      {
        "label": "Interview",
        "count": "18"
      },
      {
        "label": "Selected",
        "count": "6"
      },
      {
        "label": "Rejected",
        "count": "52"
      }
    ]
  },
  "90d": {
    "metrics": [
      {
        "label": "Active Jobs",
        "icon": "work",
        "value": "15",
        "note": "+2"
      },
      {
        "label": "Total Applications",
        "icon": "description",
        "value": "982",
        "note": "+18.4%"
      },
      {
        "label": "Shortlisted",
        "icon": "star",
        "value": "118",
        "note": "12.1%"
      },
      {
        "label": "Interviews",
        "icon": "forum",
        "value": "54",
        "note": "+4"
      },
      {
        "label": "Hires",
        "icon": "verified",
        "value": "19",
        "note": "1.7%"
      }
    ],
    "peak": "31 / day",
    "series": [
      40,
      90,
      130,
      170,
      200,
      215
    ],
    "topJobs": [
      {
        "name": "Staff Frontend Engineer",
        "count": "316"
      },
      {
        "name": "Senior AI Systems Engineer",
        "count": "243"
      },
      {
        "name": "Product Designer, Design Systems",
        "count": "181"
      },
      {
        "name": "Backend Infrastructure Lead",
        "count": "147"
      },
      {
        "name": "Developer Advocate",
        "count": "96"
      }
    ],
    "funnel": [
      {
        "label": "Applied",
        "count": "412"
      },
      {
        "label": "Under Review",
        "count": "237"
      },
      {
        "label": "Shortlisted",
        "count": "119"
      },
      {
        "label": "Interview",
        "count": "51"
      },
      {
        "label": "Selected",
        "count": "17"
      },
      {
        "label": "Rejected",
        "count": "147"
      }
    ]
  }
}
