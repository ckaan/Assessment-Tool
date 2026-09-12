# Job Readiness Assessment Tool

**Recommendation Document · v1.1**

> Prepared for **CanAssist**, University of Victoria — **Kaan Balseven**
> Issued 2025-03-20 · Revised 2025-03-24 · Status: Phase 1 complete

---

### Document History

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2025-03-20 | Kaan | Initial drafting |
| 1.1 | 2025-03-24 | Kaan | Recommendation report completed — Phase 1 |

### Contents

1. [Product Overview](#1-product-overview)
2. [Project Objectives](#2-project-objectives)
3. [Current Design(s)](#3-current-designs)
4. [Operating System](#4-operating-system)
5. [Hosting Options](#5-hosting-options)
6. [Intended Users of System](#6-intended-users-of-system)
7. [Known Interactions Within or Outside the Client Organization](#7-known-interactions-within-or-outside-the-client-organization)
8. [Known Constraints to Development](#8-known-constraints-to-development)
9. [Privacy and Security](#9-privacy-and-security)
10. [Accessibility and Design Elements](#10-accessibility-and-design-elements)
11. [References](#11-references)

---

## 1. Product Overview

The product aims to assess individuals on Job Readiness, which is based on pre-determined values and vision.

- **Enhance Matching Quality:** Identify suitable candidates efficiently by assessing their readiness in alignment with job requirements
- **Alignment with Organizational and Industry Goals:** Score candidates based on alignment with required skills, attitudes, and work ethics that reflect organizational and industry goals
- **Fairness:** Ensuring consistent and objective evaluation methods are implemented to minimize biases associated with subjective judgments
- **Resource Optimization:** Maximize the efficiency of support and development efforts by identifying individuals who demonstrate higher levels of readiness and potential, suggesting training and advisory resources

This tool helps identify individuals' strengths and areas for growth by objectively evaluating their skills, attitudes, and overall readiness. The project aims to support more informed development planning, ensure fair and unbiased assessments, and promote alignment with organizational expectations. Ultimately, it seeks to improve engagement and support efforts, also contribute to individual success and satisfaction.

## 2. Project Objectives

The product should meet the following objectives to effectively assess individuals :

- **Evaluate Candidate Preparedness** — Develop a comprehensive assessment tool that evaluates candidates' cognitive, intrapersonal, and interpersonal competencies to ensure alignment with job requirements and organizational culture [1].
- **Identify Development Needs of Candidate** — The tool also highlights areas for growth, supporting personalized training and development plans
- **Legal and Data Protection Compliance** — Comply with British Columbia Laws, PIPA.

Key features required to meet these objectives include:

### 2.1 Dashboard for Candidate Insights

Present data in a straightforward manner to ensure quick comprehension, placing summary metrics , facilitating a flow of information.

### 2.2 Assessing Competency, Cultural Fit, Adaptability, Compliance, Soft Skills

To ensure candidates not only meet job-specific requirements but also align with the organization’s culture, values, and ethical expectations

### 2.3 Follow WR Conceptual Foundations

Foundations Criterias: Self-Development, Critical Thinking, Equity & Inclusion, Leadership, Professionalism, Teamwork, Technology.

<p align="center">
<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="wr-fig-title wr-fig-desc" width="100%">
  <title id="wr-fig-title">Conceptual model of Work Readiness</title>
  <desc id="wr-fig-desc">A demand/supply equilibrium feeding a central Work Readiness node, fed by Educational Institutions, surrounded by regional, technological, social and economic factors.</desc>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#8493ac"></path>
    </marker>
  </defs>
  <rect width="720" height="360" fill="#ffffff"></rect>
  <g font-family="monospace" font-size="12" fill="#8493ac">
    <rect x="18" y="14" width="100" height="26" rx="13" fill="none" stroke="#b9c3d4"></rect>
    <text x="68" y="31" text-anchor="middle">REGION</text>
    <rect x="602" y="14" width="100" height="26" rx="13" fill="none" stroke="#b9c3d4"></rect>
    <text x="652" y="31" text-anchor="middle">TECHNOLOGY</text>
    <rect x="18" y="320" width="100" height="26" rx="13" fill="none" stroke="#b9c3d4"></rect>
    <text x="68" y="337" text-anchor="middle">SOCIAL</text>
    <rect x="602" y="320" width="110" height="26" rx="13" fill="none" stroke="#b9c3d4"></rect>
    <text x="657" y="337" text-anchor="middle">ECONOMIC</text>
  </g>
  <rect x="30" y="120" width="190" height="96" rx="10" fill="#e7f0f9" stroke="#0b5fa5"></rect>
  <text x="125" y="148" text-anchor="middle" font-weight="600" font-size="15" fill="#16233a">Demand</text>
  <text x="125" y="166" text-anchor="middle" font-size="11" fill="#51617a">Functional approach</text>
  <text x="125" y="188" text-anchor="middle" font-size="11" fill="#51617a">Employer needs &amp;</text>
  <text x="125" y="202" text-anchor="middle" font-size="11" fill="#51617a">expectations</text>
  <rect x="500" y="120" width="190" height="96" rx="10" fill="#f7ecd9" stroke="#b8791a"></rect>
  <text x="595" y="148" text-anchor="middle" font-weight="600" font-size="15" fill="#16233a">Supply</text>
  <text x="595" y="166" text-anchor="middle" font-size="11" fill="#51617a">Behavioural approach</text>
  <text x="595" y="188" text-anchor="middle" font-size="11" fill="#51617a">Individual behaviour,</text>
  <text x="595" y="202" text-anchor="middle" font-size="11" fill="#51617a">goals &amp; growth</text>
  <circle cx="360" cy="168" r="66" fill="#ffffff" stroke="#06304f" stroke-width="2"></circle>
  <text x="360" y="160" text-anchor="middle" font-weight="700" font-size="15" fill="#16233a">Work</text>
  <text x="360" y="180" text-anchor="middle" font-weight="700" font-size="15" fill="#16233a">Readiness</text>
  <text x="360" y="198" text-anchor="middle" font-family="monospace" font-size="9" letter-spacing="1" fill="#8493ac">EQUILIBRIUM</text>
  <line x1="220" y1="168" x2="292" y2="168" stroke="#8493ac" stroke-width="1.5" marker-end="url(#arrow)" marker-start="url(#arrow)"></line>
  <line x1="500" y1="168" x2="428" y2="168" stroke="#8493ac" stroke-width="1.5" marker-end="url(#arrow)" marker-start="url(#arrow)"></line>
  <rect x="260" y="272" width="200" height="58" rx="9" fill="#ffffff" stroke="#b9c3d4"></rect>
  <text x="360" y="296" text-anchor="middle" font-weight="600" font-size="13" fill="#16233a">Educational Institutions</text>
  <text x="360" y="313" text-anchor="middle" font-size="10.5" fill="#51617a">Curriculum, training, skill development</text>
  <line x1="330" y1="272" x2="150" y2="216" stroke="#8493ac" stroke-width="1.5" marker-end="url(#arrow)"></line>
  <line x1="390" y1="272" x2="570" y2="216" stroke="#8493ac" stroke-width="1.5" marker-end="url(#arrow)"></line>
</svg>
<br><em>Figure 1 — Conceptual model of Work Readiness, illustrated from the source description (equilibrium of demand and supply, fed by educational institutions, situated within regional, technological, social and economic context). Recreated for this report; original figure by Kamini et al. (2024) was not available at time of publishing.</em>
</p>

This diagram represents a conceptual model of Work Readiness (WR), which is in the study of Kamini and her teammates that is published in 2024, integrating multiple levels and theoretical approaches to describe how individuals become prepared for the workforce. The model is structured around an equilibrium/transformative approach, demand and supply approach. In addition, the model also affected by region, technology, social factors, economic factors, etc.

| Demand / Functional | Supply / Behavioural |
|---|---|
| Demand / Functional Approach represents the organizational needs:<br>Focus: The needs and expectations of employers for the position. | Supply / Behavioural Approach represents the individual readiness<br>Focus: How individual can express/demonstrate themselves by behaviour, goal, and personal development. |

Educational Institutions: Role: Prepares individuals through cirriculum, training, and skill development.

As an example, Douglas College's learning objectives for the WR are the following; the objectives can be classified under 5 different groups such as Communication, Professionalism, Ethics, Critical Thinking Skills, Workplace Safety [2]:

**🗣️ Communication**
- Identify barriers to communication and use strategies to overcome them.
- Display and use effective communication techniques.
- Engage in active listening.
- Differentiate between passive, aggressive, and assertive communication.
- Employ appropriate conversational skills with fellow students, coworkers, and employers.

**👔 Professionalism**
- Present themselves at job interviews in a professional manner.
- Respond to interview questions by representing their strengths.
- Ask relevant questions of potential employers.
- Prepare for an interview.
- Participate in role plays simulating professional scenarios.

**💼 Ethics**
- Demonstrate initiative, dependability, and reliability on the job.
- Demonstrate cooperative workplace behaviours.
- Demonstrate respectful interactions in a diverse, multicultural work environment.
- Identify ways of demonstrating initiative on the job.

**⚙️ Critical Thinking**
- Demonstrate problem-solving strategies.
- Describe personal attributes, strengths, and challenges.

**🦺 Workplace Safety**
- Identify and demonstrate safe work practices in accordance with WorkSafe BC guidelines.

This research and similar researches will help me to structure the assessment's context in a professional and constructive way.

### 2.4 Adaptive Assessment Engine *[Optional]*

The application may utilize artificial intelligence to dynamically adjust the difficulty and relevance of assessment questions based on the user's responses. This ensures a personalized evaluation experience that accurately reflects an individual's job readiness by focusing on their unique strengths and areas for improvement.

## 3. Current Design(s)

### 3.1 REDF's Job Readiness Assessment Tool [3]

- Supervisors evaluate employees on various performance standards using a 1 to 4 scale (1=Unsatisfactory, 4=Exemplary)
- There are five personal readiness standards on the test; an employer must meet all of them to be considered for the position

### 3.2 CareerForce's Employment Readiness Assessment [4]

- Assessment consists of 13 questions, which are classified as "About You", "Computer and Basic Skills", "Job Search Skills", "Process"
- Participants selects the statements that best represent their situation and receive recommendations to enhance job readiness.

### 3.3 Gallup's CliftonStrengths Assessment [5]

- Assessment consists of 177 paired statements, requiring participants to choose which best describes them, completed in 30 mins.
- Assessment is classified in four different categories: Executing, Influencing, Relationship Building, Strategic Thinking

## 4. Operating System

### 4.1 Application VS Web Development Cost

Web apps are generally more cost-effective than mobile apps, as they only need to be developed once to run across all platforms, making them ideal for limited budgets [6].

### 4.2 Application VS Web Analytics

| Web Analytics | App Analytics |
|---|---|
| Enables website owners to track metrics like unique visitors, page views, and user demographics, providing insights into the number of visits per page and overall site traffic [7]. | Emphasizes event-based data, capturing specific user actions such as button clicks or feature usage, providing deeper insights into user behavior within the application [7]. |

As an assessment tool, event-based analytics may not be essential unless the platform is publicly accessible. In such cases, SEO plays a more critical role in increasing visibility, while event-based tracking becomes valuable for monitoring user engagement when access is limited to invitations.

### 4.3 Front-End

`Tech: HTML, Tailwind CSS, JavaScript, React [Optional]`

These tools provide a responsive and modern UI. HTML handles structure, Tailwind CSS ensures layout and accessibility, and JavaScript manages interactivity.

### 4.4 Back-End

`Tech: Django, Python, SQL`

Django is a secure, scalable, and developer-friendly Python framework, ideal for building robust web applications. It includes built-in protections such as input validation, unique secret tokens, and secure authentication. Django's ORM safely manages SQL operations, reducing the risk of SQL injection and data leaks. Python enhances development with its simplicity, speed, and wide range of libraries.

### 4.5 Data Protection

Two items:
1) Django's built-in security features and ORM will be used to manage data operations safely and prevent common web vulnerabilities.
2) SQL will be written and executed using best practices, including parameterized queries and restricted access permissions, to minimize the risk of injection attacks or unauthorized data exposure.

## 5. Hosting Options

Essentially we are looking for a hoster that supports:<br>
Python<br>
Django<br>
SQL database<br>
JavaScript<br>
Static files support for CSS

### 5.1 Cloud Server Provider

Cloud service providers like AWS, Google Cloud, and Azure give you full control over your application's infrastructure; install your Django app, set up your own SQL database, and scale resources based on demand.

> Cost: Pay-as-you-go pricing

### 5.2 PaaS

PaaS options like Heroku and PythonAnywhere let you focus on building your application, push your code, and platform manages the hosting, scaling, and basic infrastructure. This approach avoids server administration.

> Cost: Free tiers available; plans start around $5–$10 per month.

### 5.3 Institution Hosting

UVIC might offer institutional hosting services or internal servers that can host web-based tools for research or pilot projects.

### 5.4 Container Hosting with Docker

Cons: Requires Docker knowledge

> Cost: Some free plans available, typically $7–$15/month for small apps

## 6. Intended Users of System

The product is intended to be used by two user types:

| Organization | Assess Takers |
|---|---|
| They will have the authority to see the results<br>- Career Services, Academic Advisors<br>- Employers and HR Professionals<br>- Educational Institutions | They will complete assessments to evaluate their preparedness for the workplace and the result is shown by organization's permission<br>- Employee<br>- University Student |

## 7. Known Interactions Within or Outside the Client Organization

### 7.1 Internal Interactions

The client organization will be responsible for managing the assessment process, monitoring progress, and maintaining user access. Authorized staff will also grant assess takers permission to view their results and receive feedback to support their development.

### 7.2 External Interactions

Assessment Takers (students, workers) will access the platform through a secure link or login, complete the questionnaire, and receive follow-up feedback.

Organization may grant permission-based access to reveal results or insights that support development, feedback, or educational planning.

## 8. Known Constraints to Development

### 8.1 Technical Skills and Learning Curve

As a student-led project, development may be constrained by limited experience in cloud deployment, SQL, data security compliance (PIPA), and integration of advanced front-end frameworks like React or Tailwind CSS.

### 8.2 Hosting and Deployment Limitations

While several hosting options are available, free or low-cost platforms (Heroku, PythonAnywhere) may impose limitations on storage, performance, scalability, or access to advanced configurations. These constraints could impact the application's reliability under higher usage.

### 8.3 Data Privacy and Legal Compliance

Ensuring compliance with data protection regulations such as PIPA (British Columbia) may introduce complexity in how data is collected, stored, and shared.

## 9. Privacy and Security

The system will prioritize user privacy by implementing secure login protocols, encrypted data storage, and controlled access permissions, which is making sure users only access data they're authorized to see. Sensitive user data (such as assessment results, contact details, or login credentials) will be handled in compliance with applicable regulations of PIPA.

Only client organization will have access to personally identifiable information (PII), and audit logs may be used to track access and usage for accountability. Consent mechanisms and data securing strategies will be integrated when necessary and applicable.

## 10. Accessibility and Design Elements

The project will aim to comply with the Web Content Accessibility Guidelines (WCAG) to ensure inclusive and accessible design practices for all users [8].

### 10.1 Responsive Design

Responsive design principles will also be used to ensure that the interface is optimized for use on desktops, tablets, and mobile devices via Tailwind CSS.

### 10.2 Accessibility Considerations [9]

| Group | Issue | Solution |
|---|---|---|
| Low Vision Users | Difficulty reading small text or low-contrast elements. | Use high color contrast (meet WCAG). Avoid light gray on white or similar combinations. Use scalable units instead of fixed px for font sizes. |
| Visual Distoriented Users | Hard to follow layouts with distant label-field pairings. | Use proximity to group related elements. Place labels directly above or beside inputs. |
| Colorblind Users | Inability to interpret color-only cues. | Never rely on color alone; pair it with text, icons, or patterns. Use color-blind–safe palettes. |
| Users with ADHD | Distracting UI, poor fonts, or cluttered layouts reduce comprehension. | Use clean, readable fonts. Break long content into chunks with headings and spacing. Avoid auto-playing content. |
| Screen Reader | Lack of labels, landmarks, or descriptive structure. | Ensure all buttons and links have meaningful text, not just icons. |

## 11. References

1. J. S. Caballero and A. Walker, “Employability, work readiness and the role of higher education,” Studies in Higher Education, vol. 49, no. 1, 2024. [Online]. Available: https://www.tandfonline.com/doi/full/10.1080/07294360.2024.2366322
2. Douglas College, “CAEP 0300 - Career and Employment Preparation,” Douglas College, 2024. [Online]. Available: https://www.douglascollege.ca/course/caep-0300
3. REDF, “Job Readiness Assessment Tool,” REDF Workshop, 2024. [Online]. Available: https://redfworkshop.org/resource/job-readiness-assessment-tool/
4. CareerForceMN, “Employment Readiness Assessment,” CareerForce, 2024. [Online]. Available: https://www.careerforcemn.com/employment-readiness/take
5. Gallup, “CliftonStrengths for Individuals,” Gallup, 2024. [Online]. Available: https://www.gallup.com/cliftonstrengths/en/home.aspx
6. Povio, “Pros and Cons of Responsive Web Apps vs Native Mobile Apps,” Povio Blog, 2024. [Online]. Available: https://povio.com/blog/pros-and-cons-of-responsive-web-apps-vs-native-mobile-apps
7. Mixpanel, “What App Analytics Can Tell You About Your Product That Web Analytics Can’t,” Mixpanel Blog, 2024. [Online]. Available: https://mixpanel.com/blog/what-app-analytics-can-tell-you-about-your-product-that-web-analytics-cant/
8. W3C, “Web Content Accessibility Guidelines (WCAG),” W3C Web Accessibility Initiative (WAI), 2023. [Online]. Available: https://www.w3.org/WAI/standards-guidelines/wcag/
9. Princeton University, “Design | Digital Accessibility,” Princeton Digital Accessibility, 2023. [Online]. Available: https://digital.accessibility.princeton.edu/how/design

---

*Job Readiness Assessment Tool — Recommendation Document · CanAssist · University of Victoria*
