# 02. Curriculum Architecture, Studio Specifications & Feedback Integrity

## 1. Five-Workspace Platform Architecture (`/application/interviews`)
1. **Home Hub (`/application/interviews`):** Career Profile bar (Target Role, Industry, Experience Profile, Region/Market, Core Background), quick progress summary, 5 clear destination cards, and an optional Job-Search Resources drawer (supporting directories only, never central).
2. **Curriculum — Study & Guided Practice (`/application/interviews/curriculum` & `?lesson=<id>&mode=study|practice`):**
   - 6 logical stages, 18 deep lessons covering the entire hiring journey.
   - **Study Mode:** Explains *why* communication works via authentic multi-profession examples, weak-vs-strong contrasts, register comparisons (Stiff EFL vs. AI Jargon vs. Natural American), and interactive concept tools.
   - **Practice Mode:** Guided, role-customizable interactive worksheets (bullet rewriters, JD classifiers, email composers, STAR/CAR story builders, spoken dictation/rehearsal with Nation 4/3/2 timer, and direct saving into the learner's Story Bank or Studios).
3. **Resume & CV Studio (`/application/interviews/resume`):**
   - Free, local-first, privacy-respecting editor supporting Students, Recent Graduates, Service/Hourly Workers, Career Changers, Experienced Professionals, Engineers, Healthcare Clinicians, and Researchers/Academics.
   - Full section management: edit, add, remove, toggle visibility, and **reorder** sections cleanly (Header, Positioning Summary, Education, Experience, Projects, Skills & Languages, Certifications & Licenses, Publications, Grants & Awards, Teaching & Leadership).
   - **4 Professional Templates:**
     1. `classic-serif` (Single-Column Classic Academic / Corporate Serif — clean parsing & timeless hierarchy)
     2. `latex-compact` (Technical Compact — inspired by Jake's Resume LaTeX structure)
     3. `modern-clean` (Modern Humanist Sans — restrained slate/navy accents, Layer-Cake scannability)
     4. `academic-cv` (Multi-Page Research & Academic CV — publications, grants, dissertation, teaching)
   - **Built-In Educational & Quality Tools:** Live WYSIWYG Paper Preview (US Letter / A4 toggle), **Plain-Text Parsing Preview** (shows exact linear extracted text so learners inspect readability themselves — zero false "ATS score" claims!), Honest Bullet Quality Checklist, Regional Norm Guardrails (reminding US/UK/CA/SG applicants to omit photos/DOB), **Free Watermark-Free Selectable-Text PDF Export** (via clean isolated print-iframe CSS), **LaTeX `.tex` Source Download** (with `\input{glyphtounicode}\pdfgentounicode=1`), and JSON Export/Import backup.
4. **Cover Letter Studio (`/application/interviews/cover-letter`):**
   - Guided **Job-Need-to-Proof Bridge Worksheet** (paste or summarize 2-3 employer needs -> pull matching evidence from your Story Bank -> draft specific paragraphs).
   - **3 Clean Templates:** Matching `classic-serif`, `modern-clean`, and `compact-direct`.
   - **Credibility & Cliché Check:** Highlights generic AI/flattery boilerplate phrases ("passionate visionary", "synergy", "hit the ground running", "lifelong dream") transparently as style cues, never claiming to score sincerity.
   - Live WYSIWYG Preview, multiple saved drafts, and **Free Watermark-Free Selectable-Text PDF Export**.
5. **Story Bank & Career Kit (`/application/interviews/stories`) + Independent Mock Interview Simulator (`/application/interviews/mock`):**
   - **Story Bank:** Learners curate 4-6 versatile personal evidence stories (tagged to Interview Question Families C, E, F, H, I), plus reusable 60-second Intro, Honest Motivation statement, Questions to Ask Interviewers, and a read-only viewer for any legacy notes saved in the old course (`learning.responses`).
   - **Mock Interview Simulator:** Strictly separates **Independent Performance** from Guided Study!
     - Choose Interview Type (`Recruiter Screen`, `Behavioral & Situational Loop`, `Difficult & Follow-Up Stress Test`, `Full Multi-Round Simulation`) and Industry/Role context.
     - **During Simulation:** ZERO answer frameworks, ZERO STAR hints, ZERO sample phrasing shown before responding! Interviewer asks realistic questions (with optional spoken General American TTS audio), listens via browser speech dictation or typed draft under a realistic pace clock, and triggers **realistic contextual follow-up probes** ("What was your specific part in that?", "How did you verify that worked?", "What would you change next time?").
     - **Post-Simulation Debrief:** Unlocks a structured 7-criterion self- and evidence-reflection rubric (**Relevance, Clarity, Specificity, Coherence, Concrete Evidence, Natural Spoken Language, Authenticity**), explicitly disclaiming that no tool can objectively measure personality, sincerity, or employability, plus side-by-side comparison with your Story Bank and session log history.

## 2. Routing & Isolation Guarantees
- `src/web/learning.js`: Extend `/application/interviews` cleanly to support sub-views (`/application/interviews`, `/application/interviews/(curriculum|resume|cover-letter|stories|mock)` plus sanitized `?lesson=...&mode=study|practice`) while keeping `/application/interviews` itself resolving with `id: 'interviews'`, preserving ALL legacy `sanitizeLearning` keys (`application-jobs-*`) and leaving IELTS, TOEIC, Reading, Social Fluency, and Academic routes 100% untouched!
- `src/web/jobs/jobsState.js`: Isolated local storage key `artico.jobs.career.v1` with clear local-privacy notice and one-click "Clear Local Career Data" control for shared devices.
