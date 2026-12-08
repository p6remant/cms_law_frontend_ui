# Vanguard & Sterling LLP — Law Firm CMS

A custom, section-based Content Management System (CMS) and public website frontend engineered for **Vanguard & Sterling LLP**, an elite corporate governance and appellate litigation law firm.

Built with **Next.js App Router (React 19)**, **TypeScript**, and **Tailwind CSS**.

---

## 🏛️ System Highlights

- **Section-Based Page Builder**: Build pages dynamically by composing, reordering, and configuring reusable legal components (Hero, Partners Carousel, Practice Directory, Statistics, FAQs, Accolades, CTAs, Rich Text, etc.).
- **Zero Inline Clutter (Focused Modals)**: Adding or editing collection items (partners, slides, FAQs, testimonials, metrics) opens lightweight modals with clean placeholders, keeping the inspector uncluttered.
- **Universal Image Upload System**: Drag-and-drop or file select from local disk (auto-saved as data URLs and registered to the Media Library), 1-click select from Media Library, or external URL fallback.
- **Intuitive Navigation Manager**: Drag-and-drop / single-click reordering, dropdown child nesting, live menu placement selection, automatic page-title syncing, and real-time Desktop / Mobile simulation.
- **1-Click Navigation Linking**: Automatically add new CMS pages to the main navigation menu during page creation.
- **Hierarchical Visibility Engine**: Clean suppression rules (Site $\rightarrow$ Page $\rightarrow$ Section $\rightarrow$ Child Link) where hiding content never deletes it.
- **SSR-Safe Client Persistence**: Full offline/local operation with `localStorage` reactive synchronization and pre-seeded demonstration data.

---

## 📁 Project Architecture

For a comprehensive guide on architecture, data flow, and how each feature works, see [IMPLEMENTATION.md](file:///c:/Users/RemantaPaudelKhatri/Desktop/Projects/cms/IMPLEMENTATION.md).

```
src/
├── app/
│   ├── (website)/                  # Public website routes (Home, The Firm, Practice, Partners, FAQ, Contact, Blog)
│   └── admin/                      # Administration CMS (/admin/pages, /admin/navigation, /admin/media, etc.)
├── components/
│   ├── admin/
│   │   ├── page-builder/           # Section list, 3-tab inspector, section library modal, collection modals
│   │   ├── navigation/             # Navigation link modals and placement controls
│   │   └── common/                 # ImageUploadField, AdminBadge, AdminSwitch, ConfirmModal
│   └── website/                    # Public layout (Header, Footer) & DynamicPageRenderer
├── lib/
│   ├── cmsStore.ts                 # React hook & persistence engine (useCMS)
│   └── initialData.ts              # Pre-seeded firm data (partners, pages, articles)
└── types/
    └── cms.ts                      # Strict TypeScript interfaces
```

---

## 🌐 Routes Overview

### Public Website

- `/`: Homepage (Hero, practice domains, firm statistics, partners carousel, client accolades, latest insights, CTA)
- `/the-firm`: Heritage, firm history, and core values
- `/practice`: Practice area directory
- `/practice/[slug]`: Specific practice area details
- `/partners`: Senior leadership and partner directory
- `/partners/[slug]`: Detailed partner biography, court admissions, and clerkships
- `/questions`: Retention criteria, conflict checks, and billing FAQs
- `/contact`: Manhattan headquarters registry, contact lines, and confidential inquiry intake form
- `/blog`: Legal insights and publications feed
- `/blog/[slug]`: Specific legal brief and analysis
- `/[slug]`: Catch-all router for dynamic administrator-created pages

### Admin CMS Dashboard (`/admin`)

- `/admin`: Executive overview, metrics, quick actions, and recent activity
- `/admin/pages`: Full page listing with templates, status, visibility, and quick duplicate/delete
- `/admin/pages/create`: Page creation wizard with pre-configured legal templates & 1-click navigation linking
- `/admin/pages/[id]`: Modular Page Builder & Section Inspector
- `/admin/sections`: Section Library with shared vs. page-specific view and deep-linking to host pages
- `/admin/navigation`: Multi-menu builder (Header, Footer) with nested dropdowns and desktop/mobile simulation
- `/admin/media`: Universal Media Library (drag-and-drop upload, dimensions, and usage tracking)
- `/admin/blog`: Legal insights and brief editor with rich HTML support
- `/admin/seo`: Global SEO defaults, Google search snippet preview, and audit health checks
- `/admin/settings`: Firm settings, contact info, and global website kill switch

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm or pnpm

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Check TypeScript types
npx tsc --noEmit

# 4. Build for production
npm run build

# 5. Start production server
npm start
```

### URLs

- **Public Website**: [http://localhost:3000](http://localhost:3000)
- **CMS Admin**: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## 📄 Documentation

- [IMPLEMENTATION.md](file:///c:/Users/RemantaPaudelKhatri/Desktop/Projects/cms/IMPLEMENTATION.md): Complete, simple guide to the CMS architecture, component design, and workflows.

# University of Saskatchewan – M.Sc. in Computer Science

## Graduate Application and Research Statement Preparation Guide

**Target university:** University of Saskatchewan (USask), Canada  
**Target programme:** Master of Science (M.Sc.) in Computer Science – Thesis-based  
**Target intake:** September 2027  
**Applicant location:** Nepal  
**Purpose:** To understand the admission requirements, assess the applicant's current profile, prepare the application documents, and develop a research statement.

---

# 1. University and Programme Overview

The University of Saskatchewan is a Canadian public research university located in Saskatoon, Saskatchewan.

Its Department of Computer Science offers graduate programmes for students interested in advanced computer science research and professional development.

### M.Sc. Computer Science – Key information

| Item              | Information                             |
| ----------------- | --------------------------------------- |
| Degree            | Master of Science (M.Sc.)               |
| Department        | Department of Computer Science          |
| Study type        | Thesis-based                            |
| Expected duration | 20 months                               |
| Location          | Saskatoon, Saskatchewan, Canada         |
| Start term        | Fall (September)                        |
| Research focus    | Advanced study and independent research |

**Official programme page:**  
https://grad.usask.ca/programs/computer-science.php

**Department website:**  
https://www.cs.usask.ca/

---

# 2. Applicant Profile

The following information summarises the applicant's current academic and professional background.

| Category                | Applicant information                                                         |
| ----------------------- | ----------------------------------------------------------------------------- |
| Undergraduate degree    | BSc CSIT                                                                      |
| Country                 | Nepal                                                                         |
| Overall academic result | 73.86%                                                                        |
| Last-two-year average   | Approximately 70–74%                                                          |
| English test            | PTE Academic                                                                  |
| PTE overall score       | 70                                                                            |
| Speaking                | 67                                                                            |
| Listening               | 70                                                                            |
| Reading                 | 71                                                                            |
| Writing                 | 83                                                                            |
| Professional experience | Approximately 2.5 years                                                       |
| Professional field      | Software development                                                          |
| Research interest       | Software Engineering                                                          |
| Publications            | None                                                                          |
| Final-year project      | Completed; details need to be incorporated into the research statement and CV |
| Funding requirement     | Full funding required                                                         |

### Initial profile assessment

The applicant has a relevant computer science background and professional software development experience.

The overall academic result is 73.86%. The reported last-two-year average is within the 70–74% range. USask's M.Sc. programme specifies a minimum cumulative weighted average of 70% in the last two years of study, calculated using the USask grading system.

Therefore, the applicant appears promising against the stated academic threshold. However, the university must evaluate the academic records, degree equivalency and grade conversion before eligibility can be confirmed.

The professional experience can also strengthen the application by demonstrating practical software engineering knowledge. It should be connected to a meaningful research interest rather than presented only as a list of job responsibilities.

---

# 3. Admission Requirements

The following are the principal requirements published for the USask M.Sc. in Computer Science.

### 3.1 Academic qualifications

Applicants are expected to have:

- A four-year honours degree, or equivalent, from a recognised university.
- An academic background relevant to the proposed field of study.
- At least a 70% cumulative weighted average in the last two years of full-time study, using the USask grade system.
- Demonstrated ability for independent thought, advanced study and research.

**Applicant assessment:**

The applicant holds a BSc CSIT degree with an overall result of 73.86%.

The applicant should confirm that USask considers the BSc CSIT qualification equivalent to the required four-year honours degree. The last-two-year average should also be calculated from the actual transcripts rather than relying only on an estimated percentage range.

### 3.2 English language proficiency

The Computer Science department publishes the following requirements:

- TOEFL iBT: 94 overall, with no individual score below 20.
- IELTS Academic: 7.0 overall, with no individual score below 6.5.
- Duolingo English Test: 120 overall, with no individual score below 115.
- Another approved English proficiency test may be accepted.

**Applicant's PTE result:**

| Component | Score |
| --------- | ----: |
| Overall   |    70 |
| Speaking  |    67 |
| Listening |    70 |
| Reading   |    71 |
| Writing   |    83 |

The department's published list does not explicitly state a PTE Academic score. Therefore, the applicant should not assume that meeting the general university PTE threshold automatically satisfies the Computer Science department's additional English requirement.

**Action required:** Email the Graduate Program Assistant and request written confirmation that PTE Academic with an overall score of 70 and the listed component scores is accepted for the M.Sc. in Computer Science.

Contact: gradprogram@cs.usask.ca

### 3.3 Other considerations

- GRE is not compulsory, but the department indicates that a GRE result may enhance an application.
- Research experience and the ability to undertake independent study are relevant to admission.
- Publications can strengthen an application but are not listed as a mandatory requirement for M.Sc. applicants.

**Official admission requirements:**  
https://grad.usask.ca/programs/computer-science.php

---

# 4. Application Documents

Applicants should prepare the following documents.

| Document                                | Requirement / preparation                                    |
| --------------------------------------- | ------------------------------------------------------------ |
| Academic transcripts                    | PDF copies from all post-secondary institutions              |
| Degree certificate                      | Prepare a PDF copy                                           |
| English proficiency result              | PTE, IELTS, TOEFL or another test accepted by the department |
| Resume/CV                               | Concise, approximately 1–2 pages                             |
| Research statement form                 | Download and complete the official departmental form         |
| Additional research statement           | Approximately 1–3 pages, appended to the official form       |
| Reference letters                       | Three references                                             |
| GRE result                              | Optional                                                     |
| Publications                            | Optional, if available                                       |
| External scholarship/sponsorship letter | If applicable                                                |

### 4.1 Academic transcripts

Prepare complete academic transcripts from your university.

Ensure that the documents:

- Display your full name.
- Include the institution and academic programme.
- Show all courses and marks.
- Include the grading scale or transcript legend.
- Include a certified English translation if the original is not in English.

The university initially accepts preliminary or unofficial transcript copies for application assessment. Official transcripts may be requested if an admission offer is made.

### 4.2 Resume/CV

The department recommends a concise one- or two-page resume.

Your CV should include:

1. Contact information.
2. Professional summary.
3. Education.
4. Technical skills.
5. Professional experience.
6. Final-year academic project.
7. Research interests.
8. Publications, awards or certifications, if applicable.

For the final-year project, include the title, objective, technologies, your individual contribution and outcome.

Your professional experience should highlight relevant software engineering work, problem-solving, architecture, maintainability, testing and other responsibilities that demonstrate technical depth.

### 4.3 Reference letters

Three letters of reference are required.

The department prefers academic referees who can evaluate your potential for graduate-level study and research.

The current graduate programme information indicates that:

- Two referees should be academic contacts.
- The third may be academic or professional.

Recommended referees:

- Final-year project supervisor.
- University lecturer or academic supervisor.
- Professional manager or technical supervisor, where appropriate.

Contact your referees before submitting the application and confirm that they are willing to provide recommendations.

---

# 5. Research Statement – Requirements and Format

The research statement is one of the most important parts of the application.

The Computer Science department requires a brief statement of research interest of approximately **1–3 pages**.

The statement should explain:

- Specific research areas that could lead to a thesis topic.
- Your educational and employment background and how it relates to the proposed research.
- Your educational and career goals.
- How the Computer Science graduate programme can help you achieve those goals.

The department also asks applicants to identify their research problem, theoretical interests and proposed data sources or methodological approach as much as possible.

## 5.1 Do I need to use the official format?

**Yes. Use the official USask Supplemental Application / Research Statement Form.**

The form is not simply an optional template. The current graduate programme page instructs applicants to download and complete the Supplemental Application Form, which serves as the research statement document.

The official form also instructs applicants to append their 1–3-page statement to the end of the form.

### Correct preparation and submission sequence

1. Download the official research statement form.
2. Complete the sections requested in the form.
3. Prepare your own 1–3-page research-interest statement.
4. Append your written statement to the end of the completed form.
5. Save the entire document as one PDF.
6. Upload that PDF under the research statement requirement in your application portal.

**Important:** You are not preparing two independent research statement uploads. You are completing the official form and attaching your own written statement to it as instructed.

### Official form

https://www.cs.usask.ca/students/graduate/graduate-programs/research-statement-form.pdf

### 5.2 Suggested structure for your additional 1–3 pages

The following structure is a practical way to organise your statement.

**Section 1 – Introduction and research interests**

Introduce your academic background and identify the research area you want to pursue.

Potential interests include:

- Software Engineering.
- Software Maintenance and Evolution.
- Software Quality and Maintainability.
- Technical Debt.
- Software Architecture.
- Automated Software Analysis.

**Section 2 – Academic background**

Discuss your BSc CSIT education and relevant academic knowledge.

Explain how your coursework and final-year project helped develop your interest in software engineering research.

**Section 3 – Professional experience**

Describe your software development experience.

Focus on technical challenges that made you interested in investigating software engineering problems more deeply.

Examples might include:

- Maintaining large codebases.
- Managing technical debt.
- Improving code quality.
- Software architecture and scalability.
- Testing and debugging.
- Understanding the long-term maintainability of applications.

Use only examples that genuinely reflect your experience.

**Section 4 – Proposed research direction**

Describe a research problem you would like to investigate.

You do not need to present a fully finalised thesis proposal. However, the statement should show that you understand the problem and have a reasonable idea of how it could be investigated.

Include:

- The problem.
- Why it matters.
- Possible research objectives.
- Potential methodology.
- Possible data sources or evaluation approach.

**Section 5 – Academic and career goals**

Explain what you want to achieve through the M.Sc.

Discuss your interest in advanced research, software engineering, research and development, or further academic study, depending on your actual career plans.

**Section 6 – Why the University of Saskatchewan**

Explain how the programme's research areas, faculty expertise and research environment connect with your interests.

Avoid generic statements such as simply saying that USask is a prestigious university.

---

# 6. Final-Year Project – What Should You Submit?

A common question is whether the final-year project report must be submitted separately.

The department's published M.Sc. application document list does not identify a separate undergraduate project report, abstract, methodology or results document as a compulsory upload.

The final-year project should nevertheless be included in your CV and discussed in your research statement where relevant.

### Information to prepare about your project

| Item              | Information to include                         |
| ----------------- | ---------------------------------------------- |
| Project title     | Official project name                          |
| Abstract          | Short explanation of the project               |
| Problem statement | Problem the project attempted to solve         |
| Objectives        | Main goals                                     |
| Methodology       | How the project was developed or investigated  |
| Technologies      | Languages, frameworks and tools                |
| Contribution      | Your individual work                           |
| Results           | Outcomes and findings                          |
| Limitations       | Challenges or shortcomings                     |
| Future direction  | What could be improved or investigated further |

### Should the complete project report be uploaded?

Keep the complete report available, but do not treat it as a mandatory M.Sc. upload unless the application portal or department specifically requests it.

The published thesis abstract requirement is for Ph.D. applicants' previously completed M.Sc. thesis, not an undergraduate final-year project for M.Sc. applicants.

---

# 7. Potential Research Direction

Based on the applicant's Software Engineering interest and professional software development background, one possible research direction is:

## Technical Debt Detection and Maintainability Analysis in Modern Web Applications

### Background

Modern web applications often become more difficult to maintain as their codebases grow. Changes in architecture, duplicated code, complex components, inconsistent patterns and insufficient testing can increase technical debt.

These issues can affect development speed, reliability and long-term software quality.

### Possible research problem

How can software analysis techniques help identify technical debt and maintainability problems in modern web applications?

### Possible research objectives

1. Investigate common maintainability problems in modern web applications.
2. Explore methods for identifying technical debt through software metrics and static analysis.
3. Examine how architectural and code-level indicators relate to maintainability.
4. Evaluate approaches for helping developers prioritise maintenance activities.

### Possible methodology

- Review existing research on technical debt and software maintainability.
- Identify suitable open-source web application repositories.
- Collect source-code and repository-level data.
- Apply software metrics and static analysis techniques.
- Analyse identified maintainability issues.
- Evaluate the effectiveness and limitations of the proposed approach.

This is an initial research direction, not a final thesis proposal. The actual research question should be refined after reviewing relevant academic literature and identifying a suitable supervisor.

### Potential faculty connection

**Dr. Zadia Codabux**

Her listed research areas include:

- Software Engineering.
- Technical Debt.
- Software Maintenance.
- Software Analytics.
- Software Measurement and Metrics.
- Empirical Methods in Software Engineering.

Her research interests appear relevant to the proposed direction.

Faculty research areas and availability can change. Confirm whether she is accepting M.Sc. students for the intended intake before treating her as a prospective supervisor.

Programme faculty information:  
https://grad.usask.ca/programs/computer-science.php

---

# 8. Funding and Financial Support

Funding is particularly important because the applicant requires full financial support.

The Computer Science department states that applicants to its graduate programmes are automatically considered for financial support.

According to the published departmental funding information, the normal M.Sc. funding arrangement is:

| Period                    | Published funding structure                                      |
| ------------------------- | ---------------------------------------------------------------- |
| First 12 months           | Tuition at the time of admission plus an additional CAD 18,000   |
| Next 8 months             | Tuition for the eight-month period plus an additional CAD 12,000 |
| Expected funding duration | Normally 20 months                                               |

The published funding information also explains that international Master's tuition is covered through the funding arrangement, including the International Student Tuition Offset Bursary.

### Important funding conditions

- Funding is normally provided for the expected 20-month programme duration.
- Funding may end earlier if the student completes the programme earlier.
- Some funding sources require an admission GPA of at least 80% and maintenance of at least 75%.
- Most students are expected to provide departmental service hours, such as working as a lab instructor or marker.
- External scholarships may provide additional financial support.

### Important distinction

The 80% admission GPA condition applies to certain funding sources. It should not be confused with the published normal departmental M.Sc. funding arrangement.

However, automatic consideration does not mean that admission or a funding offer is guaranteed.

The applicant should obtain written confirmation of the funding package before making a final decision.

### Questions to ask the department

1. Is the normal M.Sc. funding package available to international students entering in September 2027?
2. Does the package cover the full international tuition amount?
3. Are student fees, health insurance and other compulsory expenses included?
4. Is the additional CAD 18,000 and CAD 12,000 paid directly to the student or through a combination of awards and assistantships?
5. What teaching, marking or laboratory duties are required?
6. Are there academic performance conditions for continuing funding?
7. Is funding guaranteed in the admission offer, or is it subject to a separate decision?

**Official funding information:**  
https://grad.usask.ca/programs/computer-science.php

---

# 9. Application Deadline and Fees

The current programme page lists the international Fall admission deadline as **December 15**.

For the September 2027 intake, the applicant should urgently confirm that the applicable deadline is December 15, 2026. Do not rely solely on a deadline displayed for an earlier admission cycle.

The departmental application page contains an older Fall 2026 deadline, so the department should confirm the September 2027 cycle directly.

### Application fee

The current programme page lists:

- International application fee: CAD 145.
- Domestic application fee: CAD 125.

The application is not processed until the non-refundable fee is paid.

### Application portal

https://grad.usask.ca/admissions/how-to-apply.php

### Important timing consideration

Three recommendation letters are required. Contact referees early so they have enough time to submit their recommendations.

The department also indicates that early applications may improve the chances of securing financial support.

**Graduate programme contact:**  
gradprogram@cs.usask.ca

---

# 10. Application Process – Recommended Sequence

The following is a practical sequence for preparing and submitting the application.

| Step | Action                                                                   |
| ---- | ------------------------------------------------------------------------ |
| 1    | Confirm September 2027 deadline and PTE acceptance with the department   |
| 2    | Confirm BSc CSIT degree equivalency and last-two-year grade assessment   |
| 3    | Identify suitable research interests and potential supervisors           |
| 4    | Contact three referees                                                   |
| 5    | Update the academic and professional CV                                  |
| 6    | Prepare the official research statement form                             |
| 7    | Write the additional 1–3-page research statement                         |
| 8    | Append the research statement to the completed official form             |
| 9    | Prepare transcripts, degree certificate and English test result          |
| 10   | Submit the online graduate application                                   |
| 11   | Pay the application fee                                                  |
| 12   | Upload the required PDF documents                                        |
| 13   | Follow up with referees                                                  |
| 14   | Monitor the application portal and respond to departmental communication |

Admission is competitive. The department explains that applicants are admitted individually when a suitable match is made with a faculty member willing to supervise them.

---

# 11. Questions That Must Be Confirmed with USask

Before submitting the application, the applicant should obtain answers to these questions.

1. Does the department accept PTE Academic with an overall score of 70 and component scores of 67, 70, 71 and 83?
2. Is a Nepalese BSc CSIT degree accepted as equivalent to the required four-year honours degree?
3. Is the applicant's last-two-year academic average sufficient after conversion to the USask grading system?
4. Is December 15, 2026 the correct deadline for September 2027 international M.Sc. admission?
5. Does the normal 20-month funding package apply to international M.Sc. students starting in September 2027?
6. Does the funding package cover the full international tuition amount, and what other expenses must students pay?
7. Are there faculty members currently accepting students in Software Engineering or Software Maintenance research?

---

# 12. Official References

The following official university pages should be treated as the primary sources when preparing the application.

| Resource                                  | Official link                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| M.Sc. Computer Science programme          | https://grad.usask.ca/programs/computer-science.php                                        |
| Computer Science application instructions | https://www.cs.usask.ca/students/graduate/graduate-programs/applications-for-admission.php |
| Research Statement Form                   | https://www.cs.usask.ca/students/graduate/graduate-programs/research-statement-form.pdf    |
| Graduate application portal               | https://grad.usask.ca/admissions/how-to-apply.php                                          |
| General graduate admission requirements   | https://grad.usask.ca/admissions/admission-requirements.php                                |
| Computer Science department               | https://www.cs.usask.ca/                                                                   |

**Primary source priority:** Always follow the latest Computer Science departmental application instructions and the current Supplemental Application Form if older university pages contain different information.

---

# 13. Final Assessment and Recommended Priorities

The applicant has a relevant undergraduate degree, a reported academic result above the published 70% last-two-year threshold, a PTE Academic result, and approximately 2.5 years of professional software development experience.

The most important issues to resolve are:

1. **English eligibility:** Obtain confirmation that the department accepts the applicant's PTE result.
2. **Academic equivalency:** Confirm the BSc CSIT qualification and USask-equivalent last-two-year average.
3. **Funding:** Obtain written confirmation of the normal international M.Sc. funding package and its conditions.
4. **Research statement:** Prepare a specific and credible 1–3-page statement using the official form and append it correctly.
5. **References:** Arrange three strong academic/professional recommendations.
6. **Deadline:** Confirm the September 2027 international application deadline immediately.

The applicant should not assume admission or full funding is guaranteed until receiving an official decision and a written funding offer.

**Overall recommendation:** Prioritise confirming PTE acceptance, academic equivalency, the application deadline and funding. Then focus on producing a strong research statement that connects the final-year project and professional software development experience to a specific Software Engineering research problem.
