
<h1 align="center"> Job Readiness Assessment Tool</h1>

<h3 align="center">Can Assist - University of Victoria <br><br>Kaan Balseven</h3>
<br>
<h4 align="center">Recommendation Document<br>Version 1.0</h4>
<h4 align="center">March 20, 2025</h4>

<br>
<h3>Table of Contents</h3>
Document History<br>
1. Product Overview<br>
2. Project Objectives<br>
3. Current Design(s)<br>
4. Operating System<br>
5. Hosting Options<br>
6. Intended Users of System<br>
7. Known Interactions Within or Outside the Client Organization<br>
8. Known Constraints to Development<br>
9. Privacy and Security<br>
10. Accessibility and Design Elements<br>

<br>
<h3>Document History</h3>

| **Version** | **When** | **Who** | **What** |
| ----------- | -------- | ------- | -------- |
| 1.0 | 2025-03-20 | Kaan | Initial Drafting |
| 1.1 | 2025-03-24 | Kaan | Recommendation Report Completed - Phase 1 |


<br>
<h3>1. Product Overview</h3>
<p> The product aims to assess individuals on Job Readiness, which is based on pre-determined values and vision. </p>
    
   - **Enhance Matching Quality:** Identify suitable candidates efficiently by assessing their readiness in alignment with job requirements
   - **Alignment with Organizational and Industry Goals:** Score candidates based on alignment with required skills, attitudes, and work ethics that reflect organizational and industry goals
   - **Fairness:** Ensuring consistent and objective evaluation methods are implemented to minimize biases associated with subjective judgments
   - **Resource Optimization:** Maximize the efficiency of support and development efforts by identifying individuals who demonstrate higher levels of readiness and potential, suggesting training and advisory resources
     
<p>This tool helps identify individuals' strengths and areas for growth by objectively evaluating their skills, attitudes, and overall readiness. The project aims to support more informed development planning, ensure fair and unbiased assessments, and promote alignment with organizational expectations. Ultimately, it seeks to improve engagement and support efforts, also contribute to individual success and satisfaction.</p>


<br>
<h3>2. Project Objectives</h3>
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


<h4>2.2 Assessing Competency, Cultural Fit, Adaptability, Compliance, Soft Skills </h4>

<p>  To ensure candidates not only meet job-specific requirements but also align with the organization’s culture, values, and ethical expectations </p>

<h4>2.3 Follow WR Conceptual Foundations  </h4>


<p>
  Foundations Criterias: Self-Development, Critical Thinking, Equity & Inclusion, Leadership, Professionalism, Teamwork, Technology
  </p>

   <div align="center">
  <img src="figures/foundationdiagram.jpg" alt="foundation-diagram">
</div>
<div align="center">

</div>
  <br>

This diagram represents a conceptual model of Work Readiness (WR), which is in the study of Kamini and her teammates that is published in 2024, integrating multiple levels and theoretical approaches to describe how individuals become prepared for the workforce. The model is structured around an equilibrium/transformative approach, demand and supply approach. In addition, the model also affected by region, technology, social factors, economic factors, etc.  <br>

-> Demand / Functional Approach represents the organizational needs:  <br>
 Focus: The needs and expectations of employers for the position.  <br><br>
-> Supply / Behavioural Approach represents the individual readiness  <br>
 Focus: How individual can express/demonstrate themselves by behaviour, goal, and personal development.  <br><br>

-> Educational Institutions:  <br>
    Role: Prepares individuals through cirriculum, training, and skill development.  
    <br>
    As an example, Douglas College's learning objectives for the WR are the following; the objectives can be classified under 5 different groups such as Communication, Professionalism, Ethics, Critical Thinking Skills, Workplace Safety [2]:
    <br>
    --------------------------------------------------------------------------     <br>
    <p>
    
 🗣️ Communication <br>

Identify barriers to communication and use strategies to overcome them.

Display and use effective communication techniques.

Engage in active listening.

Differentiate between passive, aggressive, and assertive communication.

Employ appropriate conversational skills with fellow students, coworkers, and employers.
<br>  
 <br>
👔 Professionalism  <br>
Present themselves at job interviews in a professional manner.

Respond to interview questions by representing their strengths.

Ask relevant questions of potential employers.

Prepare for an interview.

Participate in role plays simulating professional scenarios.
<br>
 <br>
💼 Ethics <br>
Demonstrate initiative, dependability, and reliability on the job.

Demonstrate cooperative workplace behaviours.

Demonstrate respectful interactions in a diverse, multicultural work environment.

Identify ways of demonstrating initiative on the job.
<br>
 <br>
⚙️ Critical Thinking <br>
Demonstrate problem-solving strategies.

Describe personal attributes, strengths, and challenges.
<br>
 <br>
🦺 Workplace Safety <br>
Identify and demonstrate safe work practices in accordance with WorkSafe BC guidelines.
<br>
 --------------------------------------------------------------------------  <br>
</p>
This research and similar researches will help me to structure the assessment's context in a professional and constructive way.


  <br>
<h4>2.4 Adaptive Assessment Engine [Optional] </h4>
<p>
  The application may utilize artificial intelligence to dynamically adjust the difficulty and relevance of assessment questions based on the user's responses. This ensures a personalized evaluation experience that accurately reflects an individual's job readiness by focusing on their unique strengths and areas for improvement.
</p>


<br>

<br>
<h3>3. Current Design(s)</h3>

<h4>3.1 REDF's Job Readiness Assessment Tool [3] </h4>
    - Supervisors evaluate employees on various performance standards using a 1 to 4 scale (1=Unsatisfactory, 4=Exemplary)
   <br></br> 
    - There are five personal readiness standards on the test; an employer must meet all of them to be considered for the position


<h4>3.2 CareerForce's Employment Readiness Assessment [4] </h4>
<p>
    - Assessment consists of 13 questions, which are classified as "About You", "Computer and Basic Skills", "Job Search Skills", "Process"
     <br></br>
    - Participants selects the statements that best represent their situation and receive recommendations to enhance job readiness.
</p>


<h4>3.3 Gallup's CliftonStrengths Assessment [5] </h4>
<p>
    - Assessment consists of 177 paired statements, requiring participants to choose which best describes them, completed in 30 mins.
     <br></br>
    - Assessment is classified in four different categories: Executing, Influencing, Relationship Building, Strategic Thinking
</p>







<br>
<h3>4. Operating System</h3>
<h4>4.1 Application VS Web Development Cost </h4>
<p>
    Web apps are generally more cost-effective than mobile apps, as they only need to be developed once to run across all platforms, making them ideal for limited budgets [6].
</p>

<h4>4.2 Application VS Web Analytics </h4>
<p>
 - Web Analytics: Enables website owners to track metrics like unique visitors, page views, and user demographics, providing insights into the number of visits per page and overall site traffic [7]. ​

 - App Analytics: Emphasizes event-based data, capturing specific user actions such as button clicks or feature usage, providing deeper insights into user behavior within the application [7].

As an assessment tool, event-based analytics may not be essential unless the platform is publicly accessible. In such cases, SEO plays a more critical role in increasing visibility, while event-based tracking becomes valuable for monitoring user engagement when access is limited to invitations.
</p>

<h4>4.3 Front-End </h4>
<p>
    Tech: HTML, Tailwind CSS, JavaScript, React [Optional]
</p>
These tools provide a responsive and modern UI. HTML handles structure, Tailwind CSS ensures layout and accessibility, and JavaScript manages interactivity.


<h4>4.4 Back-End</h4>
<p>
    Tech: Django, Python, SQL
</p>
Django is a secure, scalable, and developer-friendly Python framework, ideal for building robust web applications. It includes built-in protections such as input validation, unique secret tokens, and secure authentication. Django's ORM safely manages SQL operations, reducing the risk of SQL injection and data leaks. Python enhances development with its simplicity, speed, and wide range of libraries.


<h4>4.5 Data Protection</h4>
<p>
    Two items:<br>
   1) Django's built-in security features and ORM will be used to manage data operations safely and prevent common web vulnerabilities. <br>
   2) SQL will be written and executed using best practices, including parameterized queries and restricted access permissions, to minimize the risk of injection attacks or unauthorized data exposure. <br>
    
</p>




<h3>5 Hosting Options </h3>
<p> Essentially we are looking for a hoster that supports:
<br>
Python 

Django 

SQL database 

JavaScript 

Static files support for CSS
<br>
</p>
<h4>5.1 Cloud Server Provider</h4>
<p>
    Cloud service providers like AWS, Google Cloud, and Azure give you full control over your application's infrastructure; install your Django app, set up your own SQL database, and scale resources based on demand. 

Cost: Pay-as-you-go pricing

</p>

<br>
<h4>5.2 PaaS </h4>
<p>
    PaaS options like Heroku and PythonAnywhere let you focus on building your application, push your code, and platform manages the hosting, scaling, and basic infrastructure. This approach avoids server administration.

Cost: Free tiers available; plans start around $5–$10 per month.

</p>
<br>


<h4>5.3 Institution Hosting </h4>
<p>
    UVIC might offer institutional hosting services or internal servers that can host web-based tools for research or pilot projects. 

</p>
<br>



<h4>5.4 Container Hosting with Docker </h4> 
Cons: Requires Docker knowledge
<br>
Cost: Some free plans available, typically $7–$15/month for small apps

<br>

<br>
<h3>6 Intended Users of System</h3>
<p>
    The product is intended to be used by two user types: 
    <br>
    <br>
    1) Organization: They will have the authority to see the results <br>
        -Career Services, Academic Advisors <br>
        -Employers and HR Professionals <br>
        -Educational Institutions  <br>
    <br>
    2) Assess Takers: They will complete assessments to evaluate their preparedness for the workplace and the result is shown by organization's permission <br>
        -Employee <br>
        -University Student  <br>
</p>
<br>









<h3>7 Known Interactions Within or Outside the Client Organization</h3>


<h4>7.1 Internal Interactions </h4>
<p>
The client organization will be responsible for managing the assessment process, monitoring progress, and maintaining user access. Authorized staff will also grant assess takers permission to view their results and receive feedback to support their development.
</p>




<h4>7.2 External Interactions </h3>

<p>
Assessment Takers (students, workers) will access the platform through a secure link or login, complete the questionnaire, and receive follow-up feedback.

Organization may grant permission-based access to reveal results or insights that support development, feedback, or educational planning.
</p>
<br>









<h3>8 Known Constraints to Development</h3>

<h4>8.1 Technical Skills and Learning Curve</h4>
<p>
    
As a student-led project, development may be constrained by limited experience in cloud deployment, SQL, data security compliance (PIPA), and integration of advanced front-end frameworks like React or Tailwind CSS.

</p>
<br>


<h4>8.2 Hosting and Deployment Limitations</h4>
<p>
While several hosting options are available, free or low-cost platforms (Heroku, PythonAnywhere) may impose limitations on storage, performance, scalability, or access to advanced configurations. These constraints could impact the application's reliability under higher usage.
</p>
<br>



<br>
<h4>8.3 Data Privacy and Legal Compliance</h4>
<p>
Ensuring compliance with data protection regulations such as PIPA (British Columbia) may introduce complexity in how data is collected, stored, and shared.
</p>
<br>







<h3>9 Privacy and Security</h3>
<br>
<p>
    The system will prioritize user privacy by implementing secure login protocols, encrypted data storage, and controlled access permissions, which is making sure users only access data they're authorized to see. Sensitive user data (such as assessment results, contact details, or login credentials) will be handled in compliance with applicable regulations of PIPA. 
    <br>
Only client organization will have access to personally identifiable information (PII), and audit logs may be used to track access and usage for accountability. Consent mechanisms and data securing strategies will be integrated when necessary and applicable.
</p>
<br>



<h3>10 Accessibility and Design Elements</h3>
  The project will aim to comply with the Web Content Accessibility Guidelines (WCAG) to ensure inclusive and accessible design practices for all users [8].

<br>
<h4>10.1 Responsive Design</h4>
<p>
    Responsive design principles will also be used to ensure that the interface is optimized for use on desktops, tablets, and mobile devices via Tailwind CSS. 
</p>
<br>


<br>
<h4>10.2 Accessibility Considerations [9]</h4>
<br>
<h4>10.2.1 Low Vision Users</h4>
<p>
Issue: Difficulty reading small text or low-contrast elements.

Solution:

Use high color contrast (meet WCAG 2.1 AA: at least 4.5:1).
Avoid light gray on white or similar combinations.
Use scalable units (e.g., rem, %) instead of fixed px for font sizes.

    
</p>
<br>

<br>
<h4>10.2.2 Visual Distoriented Users</h4>
<p>
Issue: Hard to follow layouts with distant label-field pairings.

Solution:
Use proximity to group related elements.
Place labels directly above or beside inputs.
</p>
<br>



<br>
<h4>10.2.3 Colorblind Users</h4>
<p>
Issue: Inability to interpret color-only cues.

Solution:
Never rely on color alone — pair it with text, icons, or patterns.
Use color-blind–safe palettes.

</p>
<br>


<br>
<h4>10.2.4 Users with ADHD</h4>
<p>
Issue: Distracting UI, poor fonts, or cluttered layouts reduce comprehension.

Solution:
Use clean, readable fonts (like Arial, Roboto, or system fonts).
Break long content into chunks with headings and spacing.
Avoid auto-playing content.

</p>
<br>


<br>
<h4>10.2.5 Screen Reader</h4>
<p>
Issue: Lack of labels, landmarks, or descriptive structure.
    
Solution:
Ensure all buttons and links have meaningful text, not just icons.

</p>
<br>















<h3>11 References </h3>
<p>

[1]     J. S. Caballero and A. Walker, “Employability, work readiness and the role of higher education,” Studies in Higher Education, vol. 49, no. 1, 2024. [Online]. Available: https://www.tandfonline.com/doi/full/10.1080/07294360.2024.2366322

[2]     Douglas College, “CAEP 0300 - Career and Employment Preparation,” Douglas College, 2024. [Online]. Available: https://www.douglascollege.ca/course/caep-0300

[3]     REDF, “Job Readiness Assessment Tool,” REDF Workshop, 2024. [Online]. Available: https://redfworkshop.org/resource/job-readiness-assessment-tool/

[4]     CareerForceMN, “Employment Readiness Assessment,” CareerForce, 2024. [Online]. Available: https://www.careerforcemn.com/employment-readiness/take

[5]     Gallup, “CliftonStrengths for Individuals,” Gallup, 2024. [Online]. Available: https://www.gallup.com/cliftonstrengths/en/home.aspx

[6]     Povio, “Pros and Cons of Responsive Web Apps vs Native Mobile Apps,” Povio Blog, 2024. [Online]. Available: https://povio.com/blog/pros-and-cons-of-responsive-web-apps-vs-native-mobile-apps

[7]     Mixpanel, “What App Analytics Can Tell You About Your Product That Web Analytics Can’t,” Mixpanel Blog, 2024. [Online]. Available: https://mixpanel.com/blog/what-app-analytics-can-tell-you-about-your-product-that-web-analytics-cant/

[8]     W3C, “Web Content Accessibility Guidelines (WCAG),” W3C Web Accessibility Initiative (WAI), 2023. [Online]. Available: https://www.w3.org/WAI/standards-guidelines/wcag/

[9]     Princeton University, “Design | Digital Accessibility,” Princeton Digital Accessibility, 2023. [Online]. Available: https://digital.accessibility.princeton.edu/how/design

</p>




 




