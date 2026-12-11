export const JOBS_STORAGE_KEY = 'artico.jobs.career.v1'

export function createStarterResume(profileType = 'experienced') {
  const isAcademic = profileType === 'researcher'
  const isStudent = profileType === 'student' || profileType === 'recent-grad'
  const isService = profileType === 'service-hourly'
  const isEngineer = profileType === 'engineer'

  const base = {
    template: isAcademic ? 'academic-cv' : isEngineer ? 'latex-compact' : 'classic-serif',
    paperSize: 'letter',
    region: 'us-canada',
    profileType,
    header: {
      fullName: 'Jordan Tanaka',
      headline: isAcademic
        ? 'PhD Candidate, Computational Biology'
        : isEngineer
          ? 'Software Engineer (Backend & Distributed Systems)'
          : isService
            ? 'Hospitality & Front-of-House Shift Lead'
            : 'Operations & Customer Experience Coordinator',
      location: 'Seattle, WA',
      email: 'jordan.tanaka@example.com',
      phone: '(206) 555-0148',
      links: isEngineer
        ? 'linkedin.com/in/jordantanaka | github.com/jordantanaka'
        : isAcademic
          ? 'orcid.org/0000-0002-0000-0000 | scholar.google.com/jtanaka'
          : 'linkedin.com/in/jordantanaka',
    },
    sectionOrder: isAcademic
      ? ['summary', 'education', 'experience', 'publications', 'grants', 'teaching', 'skills']
      : isStudent
        ? ['education', 'experience', 'projects', 'skills', 'certifications']
        : isEngineer
          ? ['skills', 'experience', 'projects', 'education']
          : isService
            ? ['summary', 'experience', 'certifications', 'skills', 'education']
            : ['summary', 'experience', 'projects', 'skills', 'education', 'certifications'],
    hiddenSections: isAcademic
      ? ['projects', 'certifications']
      : isStudent
        ? ['summary', 'publications', 'grants', 'teaching']
        : ['publications', 'grants', 'teaching'],
    summary: isAcademic
      ? 'Doctoral researcher focused on sparse single-cell genomics and reproducible statistical pipelines in R and Python, with two first-author manuscripts and three semesters of graduate laboratory instruction.'
      : isService
        ? 'Dependable shift lead with 3+ years of high-volume cafe and retail floor operations, cash reconciliation, and new-hire training. Available for morning, weekend, and closing shifts.'
        : isEngineer
          ? 'Backend engineer with 3 years of experience building Python and PostgreSQL billing APIs, reducing webhook failure rates, and collaborating across product and support teams.'
          : 'Detail-oriented operations coordinator with 3 years of experience organizing cross-team schedules, reconciling vendor invoices, and improving onboarding workflows for fast-moving teams.',
    experience: isService
      ? [
          {
            id: 'exp-1',
            role: 'Front-of-House Shift Lead',
            org: 'Harbor Market & Cafe',
            location: 'Seattle, WA',
            dates: 'Mar 2024 - Present',
            bullets: [
              'Managed a 5-person floor team during 250-customer weekend rushes while keeping drink and food ticket waits under 7 minutes.',
              'Balanced 3 POS cash drawers totaling $4,200 per weekend shift with zero end-of-day cash variances across 11 consecutive months.',
              'Selected by store manager to train 6 newly hired associates on POS accuracy, allergen checks, and calm customer issue resolution.',
            ],
          },
          {
            id: 'exp-2',
            role: 'Retail Sales Associate',
            org: 'Cascade Outdoor Goods',
            location: 'Bellevue, WA',
            dates: 'Jun 2022 - Feb 2024',
            bullets: [
              'Assisted 60+ daily shoppers with sizing, product comparisons, and exchanges across footwear and seasonal apparel.',
              'Reorganized backroom stock shelves by SKU category, reducing item lookup time during busy afternoon shifts.',
            ],
          },
        ]
      : isEngineer
        ? [
            {
              id: 'exp-1',
              role: 'Backend Software Engineer',
              org: 'Northwind Billing Systems',
              location: 'Seattle, WA',
              dates: 'Aug 2023 - Present',
              bullets: [
                'Refactored payment webhook ingestion service in Python and PostgreSQL using idempotency keys, eliminating duplicate charge incidents across 140k monthly transactions.',
                'Profiled slow invoice-export queries and added composite indexes, reducing p95 API latency from 3.4s to 420ms.',
                'Wrote runbooks and partnered with customer support leads to cut recurring billing-escalation tickets from weekly to near zero.',
              ],
            },
            {
              id: 'exp-2',
              role: 'Software Engineering Intern',
              org: 'Pacific Logistics Tech',
              location: 'Portland, OR',
              dates: 'May 2022 - Aug 2022',
              bullets: [
                'Built an internal shipment-status diagnostics view in React and Node.js used daily by 18 dispatch coordinators.',
                'Added automated integration tests covering 24 carrier-status edge cases prior to Q3 warehouse rollout.',
              ],
            },
          ]
        : [
            {
              id: 'exp-1',
              role: 'Operations Coordinator',
              org: 'Cedarbrook Health Supply',
              location: 'Seattle, WA',
              dates: 'Apr 2023 - Present',
              bullets: [
                'Coordinated vendor purchase orders, clinic delivery schedules, and weekly inventory reconciliations across 4 regional warehouses.',
                'Standardized 400+ vendor invoices into a shared naming and tracking workflow, cutting monthly close lookup time from several minutes to under 30 seconds.',
                'Created a step-by-step onboarding checklist used to train 5 new administrative staff without disrupting daily order dispatch.',
              ],
            },
            {
              id: 'exp-2',
              role: 'Customer Support Specialist',
              org: 'Soundview Retail Services',
              location: 'Tacoma, WA',
              dates: 'Jul 2021 - Mar 2023',
              bullets: [
                'Resolved 45-60 daily email and phone inquiries regarding shipping delays, exchanges, and warranty eligibility with consistent first-contact documentation.',
                'Tracked recurring delivery-damage complaints by carrier and shared a monthly summary that helped operations renegotiate packaging rules.',
              ],
            },
          ],
    education: [
      {
        id: 'edu-1',
        degree: isAcademic
          ? 'Ph.D. in Computational Biology (Dissertation: Sparse Inference in Single-Cell Chromatin Assays)'
          : isEngineer
            ? 'B.S. in Computer Science'
            : 'B.A. in Business & Communication',
        school: 'University of Washington',
        location: 'Seattle, WA',
        dates: isAcademic ? 'Expected Jun 2027' : 'Jun 2022',
        details: isAcademic
          ? 'Advisor: Dr. Elena Morales · NSF Graduate Research Fellow'
          : 'Relevant coursework: Operations Management, Business Writing, Data Analysis',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: isEngineer ? 'OpenQueue Ledger (Personal Project)' : 'Regional Inventory Handoff Guide',
        stack: isEngineer ? 'Go, PostgreSQL, Docker' : 'Excel Power Query, SOP Documentation',
        dates: '2025',
        bullets: [
          isEngineer
            ? 'Implemented a fault-tolerant job queue with dead-letter retry policies and structured JSON logging for local development testing.'
            : 'Built a single-sheet shift handoff log consolidating open orders, carrier delays, and next-shift priorities across 3 teams.',
        ],
      },
    ],
    skills: [
      {
        id: 'sk-1',
        category: isEngineer ? 'Languages & Frameworks' : 'Operations & Tools',
        items: isEngineer
          ? 'Python, Go, TypeScript, SQL (PostgreSQL), React, Node.js, Docker, Git'
          : isService
            ? 'Square & Toast POS, Cash Handling, Inventory Counts, Shift Scheduling, Customer De-escalation'
            : 'Microsoft Excel (PivotTables, XLOOKUP), Google Workspace, Zendesk, Asana, Invoice Reconciliation',
      },
      {
        id: 'sk-2',
        category: 'Languages',
        items: 'English (Professional Fluency), Japanese (Native)',
      },
    ],
    certifications: [
      {
        id: 'cert-1',
        name: isService ? 'ServSafe Food Handler & Allergen Certification' : 'CAPM (Certified Associate in Project Management)',
        issuer: isService ? 'National Restaurant Association' : 'Project Management Institute',
        date: '2025',
      },
    ],
    publications: [
      {
        id: 'pub-1',
        citation: 'Tanaka, J., Lin, R., & Morales, E. (2025). Hierarchical variance stabilization for low-depth single-cell ATAC-seq cohorts. Bioinformatics, 41(4), 210-219.',
      },
    ],
    grants: [
      {
        id: 'gr-1',
        title: 'Graduate Research Fellowship Program (GRFP) Award',
        org: 'National Science Foundation',
        dates: '2024 - 2027',
      },
    ],
    teaching: [
      {
        id: 'tch-1',
        role: 'Graduate Teaching Assistant, Applied Biostatistics (BIOST 511)',
        org: 'University of Washington',
        dates: 'Fall 2024 - Spring 2025',
        details: 'Led weekly R lab sections for 35 graduate students and held biweekly office hours on regression diagnostics.',
      },
    ],
  }
  return base
}

export function createStarterCoverLetter() {
  const todayLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  return {
    id: 'cl-1',
    name: 'Operations Coordinator Draft',
    template: 'classic-serif',
    paperSize: 'letter',
    senderName: 'Jordan Tanaka',
    senderLocation: 'Seattle, WA',
    senderEmail: 'jordan.tanaka@example.com',
    senderPhone: '(206) 555-0148',
    date: todayLabel,
    recipientName: 'Hiring Team',
    companyName: 'Cascade Logistics Group',
    roleTitle: 'Operations Coordinator',
    companyLocation: 'Seattle, WA',
    salutation: 'Dear Cascade Logistics Operations Hiring Team,',
    need1: 'Coordinating multi-warehouse schedules and catching carrier delays early',
    need2: 'Maintaining clean vendor invoicing and onboarding documentation',
    opening:
      'I am applying for the Operations Coordinator position on your Pacific Northwest distribution team. Over the past three years at Cedarbrook Health Supply, I have managed daily delivery schedules, vendor invoicing, and shift handoffs across four regional warehouses, and your focus on tightening carrier tracking and onboarding documentation directly matches the work I do best.',
    body1:
      'In my current role, I took ownership of an unorganized archive of more than 400 monthly vendor invoices that routinely slowed down financial close. I built a standardized file-naming and spreadsheet tracking system so accounting and warehouse leads could verify order discrepancies in under 30 seconds instead of digging through email threads. That same habit of spotting recurring operational friction early would help your team reduce missed handoffs between dispatch and billing.',
    body2:
      'I also enjoy making day-to-day workflows easier for teammates. When our branch hired five new administrative coordinators last year, I wrote a clear step-by-step intake checklist and trained each hire during their first two weeks, keeping daily order accuracy steady during peak volume.',
    closing:
      'Thank you for considering my application. I would welcome a conversation about how my scheduling and documentation background can support your distribution team this quarter.',
    signoff: 'Sincerely,',
  }
}

export function emptyJobsState() {
  return {
    version: 1,
    profile: {
      targetRole: '',
      industry: 'corporate-admin',
      profileType: 'experienced',
      region: 'us-canada',
      targetEmployer: '',
      backgroundSummary: '',
      honestMotivations: [],
    },
    completedLessons: [],
    lessonNotes: {},
    stories: [
      {
        id: 'story-sample-1',
        title: 'Example: Untangling a peak-hour workflow bottleneck',
        families: ['C', 'H'],
        situation: 'During our busiest quarter, urgent customer requests and vendor updates were arriving across three separate channels and orders were slipping through.',
        task: 'As the coordinator on shift, I needed to keep priority orders moving without waiting for a new software tool.',
        action: 'I created a single shared intake log sorted by cutoff deadline, confirmed expectations with two shift leads in a 5-minute morning check-in, and flagged delayed shipments to clients before they called in.',
        result: 'Zero carrier cutoffs were missed over the next six weeks, and the team kept using the intake sheet as its standard handoff template.',
        reflection: 'Proactive 5-minute alignment beats reactive firefighting.',
        isSample: true,
      },
    ],
    kit: {
      introDraft: '',
      motivationDraft: '',
      weaknessDraft: '',
      questionsToAsk: [
        'What separates solid from strong performance during the first 90 days in this role?',
        'What is the main workflow bottleneck this team is focused on improving right now?',
      ],
    },
    resume: createStarterResume('experienced'),
    coverLetters: [createStarterCoverLetter()],
    activeCoverLetterId: 'cl-1',
    mockSessions: [],
  }
}

export function sanitiseJobsState(raw) {
  const base = emptyJobsState()
  if (!raw || typeof raw !== 'object') return base
  if (raw.profile && typeof raw.profile === 'object') {
    base.profile = {
      ...base.profile,
      targetRole: String(raw.profile.targetRole ?? '').slice(0, 140),
      industry: String(raw.profile.industry ?? base.profile.industry).slice(0, 48),
      profileType: String(raw.profile.profileType ?? base.profile.profileType).slice(0, 48),
      region: String(raw.profile.region ?? base.profile.region).slice(0, 48),
      targetEmployer: String(raw.profile.targetEmployer ?? '').slice(0, 140),
      backgroundSummary: String(raw.profile.backgroundSummary ?? '').slice(0, 1200),
      honestMotivations: Array.isArray(raw.profile.honestMotivations)
        ? raw.profile.honestMotivations.filter((x) => typeof x === 'string').slice(0, 10)
        : [],
    }
  }
  if (Array.isArray(raw.completedLessons)) {
    base.completedLessons = Array.from(
      new Set(raw.completedLessons.filter((id) => typeof id === 'string' && id.length <= 64)),
    )
  }
  if (raw.lessonNotes && typeof raw.lessonNotes === 'object' && !Array.isArray(raw.lessonNotes)) {
    for (const [k, v] of Object.entries(raw.lessonNotes)) {
      if (typeof k === 'string' && typeof v === 'string') {
        base.lessonNotes[k] = v.slice(0, 5000)
      }
    }
  }
  if (Array.isArray(raw.stories)) {
    base.stories = raw.stories
      .filter((s) => s && typeof s === 'object' && typeof s.id === 'string')
      .slice(0, 30)
  }
  if (raw.kit && typeof raw.kit === 'object') {
    base.kit = {
      introDraft: String(raw.kit.introDraft ?? '').slice(0, 2500),
      motivationDraft: String(raw.kit.motivationDraft ?? '').slice(0, 2500),
      weaknessDraft: String(raw.kit.weaknessDraft ?? '').slice(0, 2500),
      questionsToAsk: Array.isArray(raw.kit.questionsToAsk)
        ? raw.kit.questionsToAsk.filter((q) => typeof q === 'string' && q.trim()).slice(0, 15)
        : base.kit.questionsToAsk,
    }
  }
  if (raw.resume && typeof raw.resume === 'object' && raw.resume.header) {
    base.resume = {
      ...base.resume,
      ...raw.resume,
      header: { ...base.resume.header, ...(raw.resume.header || {}) },
    }
  }
  if (Array.isArray(raw.coverLetters)) {
    const validLetters = raw.coverLetters
      .filter((c) => c && typeof c === 'object' && typeof c.id === 'string')
      .slice(0, 15)
    if (validLetters.length > 0) {
      base.coverLetters = validLetters
      base.activeCoverLetterId =
        typeof raw.activeCoverLetterId === 'string' &&
        validLetters.some((c) => c.id === raw.activeCoverLetterId)
          ? raw.activeCoverLetterId
          : validLetters[0].id
    }
  }
  if (Array.isArray(raw.mockSessions)) {
    base.mockSessions = raw.mockSessions
      .filter((m) => m && typeof m === 'object' && typeof m.id === 'string')
      .slice(0, 20)
  }
  return base
}

export function loadJobsState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return emptyJobsState()
    const raw = window.localStorage.getItem(JOBS_STORAGE_KEY)
    if (!raw) return emptyJobsState()
    return sanitiseJobsState(JSON.parse(raw))
  } catch {
    return emptyJobsState()
  }
}

export function saveJobsState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false
    window.localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(sanitiseJobsState(state)))
    return true
  } catch {
    return false
  }
}

export function clearJobsState() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(JOBS_STORAGE_KEY)
    }
  } catch {
    // ignore storage errors
  }
  return emptyJobsState()
}

export function extractLegacyJobsNotes(learningResponses = {}) {
  if (!learningResponses || typeof learningResponses !== 'object') return []
  return Object.entries(learningResponses)
    .filter(([key, val]) => key.startsWith('application-jobs-note-') && typeof val === 'string' && val.trim())
    .map(([key, val]) => ({
      legacyId: key.replace('application-jobs-note-', ''),
      text: val,
    }))
}
