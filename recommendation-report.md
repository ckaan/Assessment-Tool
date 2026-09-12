<h1 align="center">Job Readiness Assessment Tool</h1>

<h3 align="center">Can Assist - University of Victoria <br><br>Kaan Balseven</h3>
<br>
<h4 align="center">Recommendation Document<br>Version 1.0</h4>
<h4 align="center">March 20, 2025</h4>

<br>
<h3>Table of Contents</h3>

<a href="#document-history">Document History</a><br>
<a href="#s1">1. Product Overview</a><br>
<a href="#s2">2. Project Objectives</a><br>
<a href="#s3">3. Current Design(s)</a><br>
<a href="#s4">4. Operating System</a><br>
<a href="#s5">5. Hosting Options</a><br>
<a href="#s6">6. Intended Users of System</a><br>
<a href="#s7">7. Known Interactions Within or Outside the Client Organization</a><br>
<a href="#s8">8. Known Constraints to Development</a><br>
<a href="#s9">9. Privacy and Security</a><br>
<a href="#s10">10. Accessibility and Design Elements</a><br>
<a href="#s11">11. References</a>

<br>
<h3 id="document-history">Document History</h3>

| **Version** | **When** | **Who** | **What** |
| ----------- | -------- | ------- | -------- |
| 1.0 | 2025-03-20 | Kaan | Initial Drafting |
| 1.1 | 2025-03-24 | Kaan | Recommendation Report Completed - Phase 1 |


<br>
<h3 id="s1">1. Product Overview</h3>
<p> The product aims to assess individuals on Job Readiness, which is based on pre-determined values and vision. </p>

   - **Enhance Matching Quality:** Identify suitable candidates efficiently by assessing their readiness in alignment with job requirements
   - **Alignment with Organizational and Industry Goals:** Score candidates based on alignment with required skills, attitudes, and work ethics that reflect organizational and industry goals
   - **Fairness:** Ensuring consistent and objective evaluation methods are implemented to minimize biases associated with subjective judgments
   - **Resource Optimization:** Maximize the efficiency of support and development efforts by identifying individuals who demonstrate higher levels of readiness and potential, suggesting training and advisory resources

<p>This tool helps identify individuals' strengths and areas for growth by objectively evaluating their skills, attitudes, and overall readiness. The project aims to support more informed development planning, ensure fair and unbiased assessments, and promote alignment with organizational expectations. Ultimately, it seeks to improve engagement and support efforts, also contribute to individual success and satisfaction.</p>

<br>
<h3 id="s2">2. Project Objectives</h3>
<p>The product should meet the following objectives to effectively assess individuals :</p>

   - Evaluate Candidate Preparedness
      -  Develop a comprehensive assessment tool that evaluates candidates' cognitive, intrapersonal, and interpersonal competencies to ensure alignment with job requirements and organizational culture [1].
   - Identify Development Needs of Candidate
      -  The tool also highlights areas for growth, supporting personalized training and development plans
   - Legal and Data Protection Compliance
      - Comply with British Columbia Laws, PIPA.

<p>Key features required to meet these objectives include:</p>

<h4>2.1 Dashboard for Candidate Insights</h4>
<p>
  Present data in a straightforward manner to ensure quick comprehension, placing summary metrics , facilitating a flow of information.
</p>

<h4>2.2 Assessing Competency, Cultural Fit, Adaptability, Compliance, Soft Skills</h4>
<p>  To ensure candidates not only meet job-specific requirements but also align with the organization’s culture, values, and ethical expectations </p>

<h4>2.3 Follow WR Conceptual Foundations</h4>
<p>
  Foundations Criterias: Self-Development, Critical Thinking, Equity & Inclusion, Leadership, Professionalism, Teamwork, Technology
</p>

<div align="center">
  <img src="figures/foundationdiagram.jpg" alt="foundation-diagram">
</div>
<br>

<p>This diagram represents a conceptual model of Work Readiness (WR), which is in the study of Kamini and her teammates that is published in 2024, integrating multiple levels and theoretical approaches to describe how individuals become prepared for the workforce. The model is structured around an equilibrium/transformative approach, demand and supply approach. In addition, the model also affected by region, technology, social factors, economic factors, etc.</p>

<p>
-> Demand / Functional Approach represents the organizational needs:<br>
&nbsp;&nbsp;Focus: The needs and expectations of employers for the position.
</p>
<p>
-> Supply / Behavioural Approach represents the individual readiness<br>
&nbsp;&nbsp;Focus: How individual can express/demonstrate themselves by behaviour, goal, and personal development.
</p>
<p>
-> Educational Institutions:<br>
&nbsp;&nbsp;Role: Prepares individuals through cirriculum, training, and skill development.
</p>

<p>As an example, Douglas College's learning objectives for the WR are the following; the objectives can be classified under 5 different groups such as Communication, Professionalism, Ethics, Critical Thinking Skills, Workplace Safety [2]:</p>

<hr>

<h5>🗣️ Communication</h5>
<p>
Identify barriers to communication and use strategies to overcome them.<br>
Display and use effective communication techniques.<br>
Engage in active listening.<br>
Differentiate between passive, aggressive, and assertive communication.<br>
Employ appropriate conversational skills with fellow students, coworkers, and employers.
</p>

<h5>👔 Professionalism</h5>
<p>
Present themselves at job interviews in a professional manner.<br>
Respond to interview questions by representing their strengths.<br>
Ask relevant questions of potential employers.<br>
Prepare for an interview.<br>
Participate in role plays simulating professional scenarios.
</p>

<h5>💼 Ethics</h5>
<p>
Demonstrate initiative, dependability, and reliability on the job.<br>
Demonstrate cooperative workplace behaviours.<br>
Demonstrate respectful interactions in a diverse, multicultural work environment.<br>
Identify ways of demonstrating initiative on the job.
</p>

<h5>⚙️ Critical Thinking</h5>
<p>
Demonstrate problem-solving strategies.<br>
Describe personal attributes, strengths, and challenges.
</p>

<h5>🦺 Workplace Safety</h5>
<p>
Identify and demonstrate safe work practices in accordance with WorkSafe BC guidelines.
</p>

<hr>

<p>This research and similar researches will help me to structure the assessment's context in a professional and constructive way.</p>

<br>
<h4>2.4 Adaptive Assessment Engine [Optional]</h4>
<p>
  The application may utilize artificial intelligence to dynamically adjust the difficulty and relevance of assessment questions based on the user's responses. This ensures a personalized evaluation experience that accurately reflects an individual's job readiness by focusing on their unique strengths and areas for improvement.
</p>

<br>
<h3 id="s3">3. Current Design(s)</h3>

<h4>3.1 REDF's Job Readiness Assessment Tool [3]</h4>
<p>
- Supervisors evaluate employees on various performance standards using a 1 to 4 scale (1=Unsatisfactory, 4=Exemplary)<br>
- There are five personal readiness standards on the test; an employer must meet all of them to be considered for the position
</p>

<h4>3.2 CareerForce's Employment Readiness Assessment [4]</h4>
<p>
- Assessment consists of 13 questions, which are classified as "About You", "Computer and Basic Skills", "Job Search Skills", "Process"<br>
- Participants selects the statements that best represent their situation and receive recommendations to enhance job readiness.
</p>

<h4>3.3 Gallup's CliftonStrengths Assessment [5]</h4>
<p>
- Assessment consists of 177 paired statements, requiring participants to choose which best describes them, completed in 30 mins.<br>
- Assessment is classified in four different categories: Executing, Influencing, Relationship Building, Strategic Thinking
</p>

<br>
<h3 id="s4">4. Operating System</h3>

<h4>4.1 Application VS Web Development Cost</h4>
<p>
    Web apps are generally more cost-effective than mobile apps, as they only need to be developed once to run across all platforms, making them ideal for limited budgets [6].
</p>

<h4>4.2 Application VS Web Analytics</h4>
<p>
 Web Analytics: Enables website owners to track metrics like unique visitors, page views, and user demographics, providing insights into the number of visits per page and overall site traffic [7].
</p>
<p>
 App Analytics: Emphasizes event-based data, capturing specific user actions such as button clicks or feature usage, providing deeper insights into user behavior within the application [7].
</p>
<p>
As an assessment tool, event-based analytics may not be essential unless the platform is publicly accessible. In such cases, SEO plays a more critical role in increasing visibility, while event-based tracking becomes valuable for monitoring user engagement when access is limited to invitations.
</p>

<h4>4.3 Front-End</h4>
<p>
    Tech: HTML, Tailwind CSS, JavaScript, React [Optional]
</p>
<p>These tools provide a responsive and modern UI. HTML handles structure, Tailwind CSS ensures layout and accessibility, and JavaScript manages interactivity.</p>

<h4>4.4 Back-End</h4>
<p>
    Tech: Django, Python, SQL
</p>
<p>Django is a secure, scalable, and developer-friendly Python framework, ideal for building robust web applications. It includes built-in protections such as input validation, unique secret tokens, and secure authentication. Django's ORM safely manages SQL operations, reducing the risk of SQL injection and data leaks. Python enhances development with its simplicity, speed, and wide range of libraries.</p>

<h4>4.5 Data Protection</h4>
<p>
Two items:<br>
1) Django's built-in security features and ORM will be used to manage data operations safely and prevent common web vulnerabilities.<br>
2) SQL will be written and executed using best practices, including parameterized queries and restricted access permissions, to minimize the risk of injection attacks or unauthorized data exposure.
</p>

<br>
<h3 id="s5">5. Hosting Options</h3>
<p>
Essentially we are looking for a hoster that supports:<br>
Python<br>
Django<br>
SQL database<br>
JavaScript<br>
Static files support for CSS
</p>

<h4>5.1 Cloud Server Provider</h4>
<p>
    Cloud service providers like AWS, Google Cloud, and Azure give you full control over your application's infrastructure; install your Django app, set up your own SQL database, and scale resources based on demand.
</p>
<p>Cost: Pay-as-you-go pricing</p>

<h4>5.2 PaaS</h4>
<p>
    PaaS options like Heroku and PythonAnywhere let you focus on building your application, push your code, and platform manages the hosting, scaling, and basic infrastructure. This approach avoids server administration.
</p>
<p>Cost: Free tiers available; plans start around $5–$10 per month.</p>

<h4>5.3 Institution Hosting</h4>
<p>
    UVIC might offer institutional hosting services or internal servers that can host web-based tools for research or pilot projects.
</p>

<h4>5.4 Container Hosting with Docker</h4>
<p>
Cons: Requires Docker knowledge<br>
Cost: Some free plans available, typically $7–$15/month for small apps
</p>

<br>
<h3 id="s6">6. Intended Users of System</h3>
<p>
    The product is intended to be used by two user types:
</p>
<p>
    1) Organization: They will have the authority to see the results<br>
    &nbsp;&nbsp;- Career Services, Academic Advisors<br>
    &nbsp;&nbsp;- Employers and HR Professionals<br>
    &nbsp;&nbsp;- Educational Institutions
</p>
<p>
    2) Assess Takers: They will complete assessments to evaluate their preparedness for the workplace and the result is shown by organization's permission<br>
    &nbsp;&nbsp;- Employee<br>
    &nbsp;&nbsp;- University Student
</p>

<br>
<h3 id="s7">7. Known Interactions Within or Outside the Client Organization</h3>

<h4>7.1 Internal Interactions</h4>
<p>
The client organization will be responsible for managing the assessment process, monitoring progress, and maintaining user access. Authorized staff will also grant assess takers permission to view their results and receive feedback to support their development.
</p>

<h4>7.2 External Interactions</h4>
<p>
Assessment Takers (students, workers) will access the platform through a secure link or login, complete the questionnaire, and receive follow-up feedback.
</p>
<p>
Organization may grant permission-based access to reveal results or insights that support development, feedback, or educational planning.
</p>

<br>
<h3 id="s8">8. Known Constraints to Development</h3>

<h4>8.1 Technical Skills and Learning Curve</h4>
<p>
As a student-led project, development may be constrained by limited experience in cloud deployment, SQL, data security compliance (PIPA), and integration of advanced front-end frameworks like React or Tailwind CSS.
</p>

<h4>8.2 Hosting and Deployment Limitations</h4>
<p>
While several hosting options are available, free or low-cost platforms (Heroku, PythonAnywhere) may impose limitations on storage, performance, scalability, or access to advanced configurations. These constraints could impact the application's reliability under higher usage.
</p>

<h4>8.3 Data Privacy and Legal Compliance</h4>
<p>
Ensuring compliance with data protection regulations such as PIPA (British Columbia) may introduce complexity in how data is collected, stored, and shared.
</p>

<br>
<h3 id="s9">9. Privacy and Security</h3>
<p>
    The system will prioritize user privacy by implementing secure login protocols, encrypted data storage, and controlled access permissions, which is making sure users only access data they're authorized to see. Sensitive user data (such as assessment results, contact details, or login credentials) will be handled in compliance with applicable regulations of PIPA.
</p>
<p>
Only client organization will have access to personally identifiable information (PII), and audit logs may be used to track access and usage for accountability. Consent mechanisms and data securing strategies will be integrated when necessary and applicable.
</p>

<br>
<h3 id="s10">10. Accessibility and Design Elements</h3>
<p>The project will aim to comply with the Web Content Accessibility Guidelines (WCAG) to ensure inclusive and accessible design practices for all users [8].</p>

<h4>10.1 Responsive Design</h4>
<p>
    Responsive design principles will also be used to ensure that the interface is optimized for use on desktops, tablets, and mobile devices via Tailwind CSS.
</p>

<h4>10.2 Accessibility Considerations [9]</h4>

<h5>10.2.1 Low Vision Users</h5>
<p>
Issue: Difficulty reading small text or low-contrast elements.
</p>
<p>
Solution:<br>
Use high color contrast (meet WCAG).<br>
Avoid light gray on white or similar combinations.<br>
Use scalable units instead of fixed px for font sizes.
</p>

<h5>10.2.2 Visual Distoriented Users</h5>
<p>
Issue: Hard to follow layouts with distant label-field pairings.
</p>
<p>
Solution:<br>
Use proximity to group related elements.<br>
Place labels directly above or beside inputs.
</p>

<h5>10.2.3 Colorblind Users</h5>
<p>
Issue: Inability to interpret color-only cues.
</p>
<p>
Solution:<br>
Never rely on color alone; pair it with text, icons, or patterns.<br>
Use color-blind–safe palettes.
</p>

<h5>10.2.4 Users with ADHD</h5>
<p>
Issue: Distracting UI, poor fonts, or cluttered layouts reduce comprehension.
</p>
<p>
Solution:<br>
Use clean, readable fonts.<br>
Break long content into chunks with headings and spacing.<br>
Avoid auto-playing content.
</p>

<h5>10.2.5 Screen Reader</h5>
<p>
Issue: Lack of labels, landmarks, or descriptive structure.
</p>
<p>
Solution:<br>
Ensure all buttons and links have meaningful text, not just icons.
</p>

<br>
<h3 id="s11">11. References</h3>
<p>

[1]&nbsp;&nbsp;&nbsp;&nbsp;J. S. Caballero and A. Walker, “Employability, work readiness and the role of higher education,” Studies in Higher Education, vol. 49, no. 1, 2024. [Online]. Available: https://www.tandfonline.com/doi/full/10.1080/07294360.2024.2366322

[2]&nbsp;&nbsp;&nbsp;&nbsp;Douglas College, “CAEP 0300 - Career and Employment Preparation,” Douglas College, 2024. [Online]. Available: https://www.douglascollege.ca/course/caep-0300

[3]&nbsp;&nbsp;&nbsp;&nbsp;REDF, “Job Readiness Assessment Tool,” REDF Workshop, 2024. [Online]. Available: https://redfworkshop.org/resource/job-readiness-assessment-tool/

[4]&nbsp;&nbsp;&nbsp;&nbsp;CareerForceMN, “Employment Readiness Assessment,” CareerForce, 2024. [Online]. Available: https://www.careerforcemn.com/employment-readiness/take

[5]&nbsp;&nbsp;&nbsp;&nbsp;Gallup, “CliftonStrengths for Individuals,” Gallup, 2024. [Online]. Available: https://www.gallup.com/cliftonstrengths/en/home.aspx

[6]&nbsp;&nbsp;&nbsp;&nbsp;Povio, “Pros and Cons of Responsive Web Apps vs Native Mobile Apps,” Povio Blog, 2024. [Online]. Available: https://povio.com/blog/pros-and-cons-of-responsive-web-apps-vs-native-mobile-apps

[7]&nbsp;&nbsp;&nbsp;&nbsp;Mixpanel, “What App Analytics Can Tell You About Your Product That Web Analytics Can’t,” Mixpanel Blog, 2024. [Online]. Available: https://mixpanel.com/blog/what-app-analytics-can-tell-you-about-your-product-that-web-analytics-cant/

[8]&nbsp;&nbsp;&nbsp;&nbsp;W3C, “Web Content Accessibility Guidelines (WCAG),” W3C Web Accessibility Initiative (WAI), 2023. [Online]. Available: https://www.w3.org/WAI/standards-guidelines/wcag/

[9]&nbsp;&nbsp;&nbsp;&nbsp;Princeton University, “Design | Digital Accessibility,” Princeton Digital Accessibility, 2023. [Online]. Available: https://digital.accessibility.princeton.edu/how/design

</p>
