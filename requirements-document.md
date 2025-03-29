<h1 align="center">Fortify | IDRPN</h1>
<h3 align="center">AI-Assisted Disaster Relief</h3>
<h4 align="center">International Disaster Response<br>and Prevention Network</h4>
<br>
<h1 align="center">Requirements Document<br></h1>
<h3 align="center">March 30, 2025</h3>

<br>
<br>

---

# Revision History  

| **Name**                              | **Date**    | **Reason for Changes**                          | **Version** |  
|---------------------------------------|-------------|------------------------------------------------|-------------|  
| **Requirements Document Draft**       | 2025-01-29  | Initial draft of core requirements              | 1.0         |  
| **Internal Review**                   | 2025-01-30  | Revised based on team feedback                 | 1.1         |  
| **Stakeholder Feedback**              | 2025-01-31  | Incorporated stakeholder feedback              | 1.2         |  
| **Technical Review**                  | 2025-02-01  | Updated system design and AI details           | 1.3         |  
| **Review and Formatting**       | 2025-02-02  | Fixed formatting and inconsistencies           | 1.4         |  
| **First Version**                     | 2025-02-02  | Approved first version for distribution        | 2.0         |  
| **Document Evaluation Feedback**      | 2025-02-06  | Improved clarity based on feedback             | 2.1         |  
| **Client Feedback**                   | 2025-02-08  | Adjusted business objectives and metrics       | 2.2         |  
| **Corrected Feedback from Previous Iteration** | 2025-02-10 | Resolved issues from prior feedback            | 2.3         |  
| **Completion of Outstanding Items**   | 2025-02-12  | Finalized all pending tasks                    | 2.4         |  
| **Second Version**          | 2025-02-15  | Finalized Part 2 with all feedback incorporated | 3.0         |
| **Corrected Feedback from Previous Iteration** | 2025-02-25 | Resolved issues from prior feedback            | 3.1         |
| **Completion of Outstanding Items**   | 2025-03-03  | Finalized all pending tasks                    | 3.2         | 
| **Review and Formatting**       | 2025-03-07  | Fixed formatting and inconsistencies           | 3.3         |  
| **Final Version for Part 3**          | 2025-03-09  | Finalized Part 3 with all feedback incorporated | 4.0         |
| **Client Feedback**                   | 2025-03-18  | Adjusted prototypes and User Stories       | 4.1        |  
| **Corrected Feedback from Previous Iteration** | 2025-03-19  | Finalized Part 4 with all feedback incorporated    | 4.2  |  

<br>

---
# Table of Contents  
1.0 [Business Requirements](#10-business-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;1.1 [Background](#11-background)  
&nbsp;&nbsp;&nbsp;&nbsp;1.2 [Business Opportunity](#12-business-opportunity)  
&nbsp;&nbsp;&nbsp;&nbsp;1.3 [Business Objectives](#13-business-objectives)  
&nbsp;&nbsp;&nbsp;&nbsp;1.4 [Success Metrics](#14-success-metrics)  
&nbsp;&nbsp;&nbsp;&nbsp;1.5 [Product Vision Statement](#15-product-vision-statement)  

2.0 [Scope and Limitations](#20-scope-and-limitations)  
&nbsp;&nbsp;&nbsp;&nbsp;2.1 [Major Features](#21-major-features)  
&nbsp;&nbsp;&nbsp;&nbsp;2.2 [Project Scope](#22-project-scope)  
&nbsp;&nbsp;&nbsp;&nbsp;2.3 [Limitations and Exclusions](#23-limitations-and-exclusions)  

3.0 [Context Description](#30-context-description)  
&nbsp;&nbsp;&nbsp;&nbsp;3.1 [User Classes and Characteristics](#31-user-classes-and-characteristics)  
&nbsp;&nbsp;&nbsp;&nbsp;3.2 [Operating Environment](#32-operating-environment)  
&nbsp;&nbsp;&nbsp;&nbsp;3.3 [Design and Implementation Constraints](#33-design-and-implementation-constraints)  
&nbsp;&nbsp;&nbsp;&nbsp;3.4 [Assumptions and Dependencies](#34-assumptions-and-dependencies)  
&nbsp;&nbsp;&nbsp;&nbsp;3.5 [Glossary of Terms](#35-glossary-of-terms)  
&nbsp;&nbsp;&nbsp;&nbsp;3.6 [References](#36-references)  

4.0 [System Features](#40-system-features)  
&nbsp;&nbsp;&nbsp;&nbsp;4.1 [Family Reunification](#41-family-reunification)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.1.1 [Description and Priority](#411-description-and-priority)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.1.2 [Functional Requirements](#412-functional-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.1.3 [Use Cases for Family Reunification](#413-use-cases-for-family-reunification)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.1.4 [User Stories](#414-user-stories)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.1.5 [Storyboards for Family Reunification](#415-storyboards-for-family-reunification)  
&nbsp;&nbsp;&nbsp;&nbsp;4.2 [Real-Time Resource Management](#42-real-time-resource-management)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.2.1 [Description and Priority](#421-description-and-priority)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.2.2 [Functional Requirements](#422-functional-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.2.3 [Use Cases](#423-use-cases)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.2.4 [User Stories](#424-user-stories)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.2.5 [Storyboards for Real-Time Resource Management](#425-storyboards-for-real-time-resource-management)  
&nbsp;&nbsp;&nbsp;&nbsp;4.3 [Automated Fundraising](#43-automated-fundraising)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.3.1 [Description and Priority](#431-description-and-priority)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.3.2 [Functional Requirements](#432-functional-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.3.3 [Use Cases](#433-use-cases)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.3.4 [User Stories](#434-user-stories)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.3.5 [Storyboards for Automated Fundraising](#435-storyboards-for-automated-fundraising)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.3.6 [Dialog Map](#436-dialog-map)  

5.0 [Data Requirements](#50-data-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;5.1 [Logical Data Models](#51-logical-data-models)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;5.1.1 [Relationship Descriptions](#511-relationship-descriptions)  
&nbsp;&nbsp;&nbsp;&nbsp;5.2 [Data Dictionary](#52-data-dictionary)  
&nbsp;&nbsp;&nbsp;&nbsp;5.3 [Reports](#53-reports)  
&nbsp;&nbsp;&nbsp;&nbsp;5.4 [Data Lifecycle](#54-data-lifecycle)  

6.0 [External Interface Requirements](#60-external-interface-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;6.1 [User Interfaces](#61-user-interfaces)  
&nbsp;&nbsp;&nbsp;&nbsp;6.2 [Hardware Interfaces](#62-hardware-interfaces)  
&nbsp;&nbsp;&nbsp;&nbsp;6.3 [Software Interfaces](#63-software-interfaces)  
&nbsp;&nbsp;&nbsp;&nbsp;6.4 [Communication Interfaces](#64-communication-interfaces)  

7.0 [Software Quality Attributes](#70-software-quality-attributes)  
&nbsp;&nbsp;&nbsp;&nbsp;7.1 [Family Reunification Non-Functional Requirements](#71-family-reunification-non-functional-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;7.2 [Real-Time Resource Management Non-Functional Requirements](#72-real-time-resource-management-non-functional-requirements)  
&nbsp;&nbsp;&nbsp;&nbsp;7.3 [Automated Fundraising Non-Functional Requirements](#73-automated-fundraising-non-functional-requirements)  

8.0 [Analysis Models](#80-analysis-models)  
&nbsp;&nbsp;&nbsp;&nbsp;8.1 [Level 0 Data Flow Diagram](#81-level-0-data-flow-diagram)  
&nbsp;&nbsp;&nbsp;&nbsp;8.2 [Level 1 Data Flow Diagram](#82-level-1-data-flow-diagram)  
&nbsp;&nbsp;&nbsp;&nbsp;8.3 [Level 2 Data Flow Diagrams](#83-level-2-data-flow-diagrams)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;8.3.1 [Family Reunification - Level 2 Data Flow Diagram](#831-family-reunification---level-2-data-flow-diagram)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;8.3.2 [Real-Time Resource Management - Level 2 Data Flow Diagram](#832-real-time-resource-management---level-2-data-flow-diagram)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;8.3.3 [Automated Fundraising - Level 2 Data Flow Diagram](#833-automated-fundraising---level-2-data-flow-diagram)  
&nbsp;&nbsp;&nbsp;&nbsp;8.4 [Sequence Diagram - Report Survivor | Family Reunification](#84-sequence-diagram---report-survivor--family-reunification)  

9.0 [Appendix](#90-appendix)  
<br>
<br>

---
# 1.0 Business Requirements  

## 1.1 Background  

Natural disasters pose significant challenges for relief efforts worldwide. The newly formed International Disaster Response and Prevention Network (IDRPN) aims to address these challenges by creating fundraising campaigns for natural disaster recovery, managing resources during disasters, and facilitating the reunification of survivors with their families. Currently, there is no dedicated system in place to support its efforts, and existing solutions are insufficient in addressing issues such as:

### **1.1.1 Slow Response Times:**  
Relief operations are delayed due to slow and disorganized planning. This can lead to response times extending from weeks to months.  

### **1.1.2 Poor Coordination:**  
Natural disaster victims often struggle to communicate with rescue and relief teams because of overwhelmed communication systems and understaffed relief teams.  

### **1.1.3 Lack of Clear Procedures:**  
Different organizations use inconsistent methods for reporting and verifying missing persons, leading to confusion, delays, and even mismatched reunifications.  


---

## 1.2 Business Opportunity  

The growing frequency and severity of natural disasters presents an urgent need for more effective disaster relief solutions. The new system will solve the following business challenges:  

### **1.2.1 Slow Disaster Response Times:**  
Wastage of resources and delay actions, ultimately causing financial losses.  

### **1.2.2 Preventable Threat to Human Safety:**  
Stemming from inadequate coordination and preparedness.  

### **1.2.3 Limited Real-Time Information During Disasters:**  
Impedes rescue teams' ability to prioritize decisions and makes it difficult for affected individuals to access critical updates quickly.  

The typical customers of this platform will be government agencies that struggle with disorganized response teams and engaging donors for natural disaster fundraising efforts.  


---

## 1.3 Business Objectives  

The following business objectives are listed in respective order, where the first one is the highest priority and the last is of least priority:  

### **1.3.1 Response Time Improvement:**  
Reduce the time taken to assess and respond to a natural disaster by 50%. A faster process enables quicker response times and more efficient planning, which saves money by minimizing delays and resource waste.  

### **1.3.2 Provide Real-Time Updates:**  
Shift from daily disaster relief updates to live monitoring. The pages should be updated every minute. This ensures all interested parties receive immediate updates, keeping them informed and better prepared for quick decision-making.  

### **1.3.3 Reduce Fundraising Costs:**  
Reduce staff involvement (hours spent) in fundraising campaigns by 60% within 3 months. This allows staff to focus on other critical relief efforts, such as coordinating rescue operations, managing shelters, or providing direct support to disaster victims. 

### **1.3.4 Improve Family Reunification:**  
Enhance family reunification by improving the accuracy and effectiveness of missing person matches with AI, with a goal of achieving at least 80% correct pairings withing the first three months. This will lead to faster identification and higher success rates in reconnecting missing persons with their families.  

---

## 1.4 Success Metrics  

The following success metrics are listed in respective order to the business objectives above:  

### **1.4.1 Response Time Improvement:**  
Reduce the time taken to assess and respond to a natural disaster by 50%. The expected time depends on the nature and scale of the disaster. These baselines are determined by disaster reports from the World Health Organization (WHO) and Red Cross.  

### **1.4.2 Real-Time Updates:**  
Ensure 95% of real-time updates are pushed every minute, with a 30-second margin of error, to maintain timely and accurate information flow.  

### **1.4.3 Reduce Fundraising Costs:**  
Reduce the time staff spend creating fundraisers by 60% by ensuring that 100% of campaign fundraisers are launched on the website within two hours of disaster confirmation, as measured by system logs and fundraiser timestamps. 

### **1.4.4 Improve Family Reunification:**  
Ensure that at least 80% of AI-generated matches correctly identify individuals based on their images within three months of their entry into the system. This metric is confirmed through matching verification by rescue workers.


---

## 1.5 Product Vision Statement  

**IDRPN’s AI-powered disaster response platform** aims to revolutionize disaster relief and recovery by leveraging cutting-edge artificial intelligence.  

The new system will:  
- Provide real-time disaster assessment
- Optimize resource distribution  
- Reunite missing persons with family members 
- Automate critical fundraising efforts  

By integrating AI-driven insights, the platform ensures a faster, more effective, and more coordinated response to natural disasters.  
 

<br>
<br>

# 2.0 Scope and Limitations  

## 2.1 Major Features  

The AI-Assisted Disaster Relief system incorporates several advanced AI technologies designed to optimize disaster response and management:  

### **2.1.1 Real-Time Resource Management:**  
This feature integrates real-time data from satellite imagery to ensure rapid and efficient allocation of rescue resources. Satellite imagery provides comprehensive visual assessments to identify and prioritize disaster-impacted areas, while social media offers up-to-the-minute updates on local conditions. By leveraging advanced AI analytics, the system evaluates the severity of incidents and determines the specific needs of each region, ensuring that resources are deployed precisely where they are needed most.

A robust prioritization matrix underpins this process, taking into account factors such as urgency, resource availability, and potential impacts on recovery efforts. This strategic framework is designed to optimize rescue operations, enhance the efficiency of response teams, and ultimately improve the overall effectiveness of disaster management.

### **2.1.2 Family Reunification:**      
The system enhances family reunification by streamlining the registration process, ensuring lost individuals are registered immediately after medical clearance and consent. Rescue workers upload facial images, and AI-assisted facial recognition scans the database for potential matches.

### **2.1.3 Automated Fundraising:**  
Uses generative AI to create and run personalized fundraising campaigns by analyzing real-time disaster data and user location information, ensuring appeals are relevant to the current situation without relying on donor history or past giving patterns. The financial transactions are securely managed by a trusted third-party service, ensuring transparency and security. Donation advertisements are then displayed in the donation section of the app, allowing users to find and donate to campaigns.  

These features are designed not only to respond to emergencies but also to prepare for and prevent future crises, thereby enhancing the resilience of vulnerable communities. 

---

## 2.2 Project Scope  

## 2.2.1 Software Description  
This AI-powered platform is designed to revolutionize disaster management by providing real-time disaster assessments, optimizing resource distribution, improving early warning capabilities, and automating fundraising efforts.  

## Purpose  
The software aims to enhance the efficiency and effectiveness of disaster response by integrating cutting-edge AI capabilities to improve decision-making, reduce response times, and streamline critical processes.  

## Benefits/Goals  

### Reduce Disaster Response Time  
Significantly reduce the time for on-the-ground assessments, cutting down from several weeks to mere hours, enabling faster and more effective response strategies.  

### Enhance Update Frequency  
Shift from periodic updates to a continuous, real-time flow of information about disaster developments and relief efforts, ensuring that stakeholders are always informed and can act swiftly.  

### Streamline Fundraising Efforts  
Reduce the need for human intervention in fundraising activities by up to 60%, automating the majority of the fundraising lifecycle—from campaign initiation to fund collection and acknowledgment.  

## 2.2.2 Business Strategy Alignment  
This project is in full alignment with IDRPN's long-term objectives of elevating global disaster preparedness and enhancing response capabilities. By integrating cutting-edge AI technologies, the platform significantly boosts operational efficiency and reduces the impact of disasters. It supports IDRPN’s core mission by delivering more rapid, effectively coordinated responses, thus accelerating recovery processes and improving resilience against future crises.  

---

## 2.3 Limitations and Exclusions  
 

### 2.3.1 Specific Disaster Types  

#### Volcanic Eruptions  
While these can be highly destructive, the initial focus is on more common natural disasters like wildfires and earthquakes. The complexities of volcanic eruptions (such as eruption prediction and specific regional impacts) will be addressed in future releases.  

#### Pandemics  
The system is primarily designed to manage natural disasters. Pandemics require a different set of resources and response strategies, which are outside the scope of this project’s current AI capabilities.  

#### Man-Made Disasters (e.g., Industrial Accidents, Terrorism)  
These types of disasters involve unique factors such as security concerns and response strategies that differ significantly from natural disasters, so they are excluded from the initial focus.  

### 2.3.2 Geographical Coverage Excluded  

#### Regions Outside of East Asia, South Asia, and North America  
The initial release will not support regions outside of these high-risk areas. Expanding coverage to other regions will be considered in future phases once the system has been fully tested and optimized for these areas.  

### 2.3.3 Language Availability Excluded  
The system will support only the following languages: Mandarin Chinese, English, Hindi, Spanish, Bengali, and Japanese. No other languages will be included at this time due to resource constraints. Future updates may consider expanding language support to reach a broader audience.

  
<br>
<br>

---
# 3.0 Context Description  

The Context Description section provides a comprehensive overview of the environment in which the International Disaster Response and Prevention Network (IDRPN) Disaster Relief Platform will operate. It outlines the various user classes, their characteristics, the operating environment, design and implementation constraints, and the assumptions and dependencies that underpin the system’s functionality and deployment. This detailed understanding ensures that the platform is tailored to meet the specific needs of its diverse stakeholders while navigating the complexities inherent in global disaster response operations.  

---

## 3.1 User Classes and Characteristics  

Understanding the different user classes and their unique characteristics is crucial for designing a system that effectively meets the needs of all stakeholders involved in disaster response and prevention. The following user classes have been identified for the IDRPN platform:  

---

### 3.1.1 Rescue Workers (Primary Users – High Priority)  

**Characteristics:**  
- Frequent users who rely on the system for real-time disaster updates and coordination.  
- Require high security privileges, including access to AI-powered victim tracking and resource allocation tools.  
- Possess moderate to high technical expertise; trained in disaster management but may require onboarding for AI-driven functionalities.  
- Primarily use live maps, predictive analytics, and logistics management tools.  

**Requirements:**  
- Real-time alerts for disaster zones.  
- AI-assisted victim identification and tracking.  
- Access to updated resource allocation data, including shelters, food, and medical supplies.  
- Mobile and offline access for use in remote disaster zones.  
- Emergency override to manually input critical data.  

---

### 3.1.2 Individuals Affected by Disasters (Primary Users – High Priority)  

**Characteristics:**  
- Emergency users who require immediate access to life-saving resources.  
- Likely experiencing distress and require a system that is easy to navigate.  
- Need assistance with locating shelters, medical aid, and food distribution centers.  
- Primarily use emergency assistance requests, family reunification tools, and real-time rescue tracking.  

**Requirements:**  
- AI-powered family reunification by rescue database.  
- Shelter and resource location services.  
- Real-time emergency assistance request system.  
- Offline access for areas with limited connectivity.

---

### 3.1.3 Government Agencies (Secondary Users – High Priority)  

**Characteristics:**  
- Institutional users who require access to disaster impact data, resource distribution information, and response coordination.  
- Require high-level system access but with data security restrictions.  
- Primarily use  disaster impact data and resource distribution analytics.  

**Requirements:**  
- AI-driven disaster impact assessment.  
- Secure access to aggregated response data.  
- Coordination tools for inter-agency collaboration.  
- Compliance reporting features for disaster response audits.  


---

### 3.1.4 Donors (Secondary Users – Medium Priority)  

**Characteristics:**  
- Occasional users interacting mainly for fundraising and donation tracking.  
- Require secure but limited access to fundraising tools and reports.  
- Varying levels of technical expertise, ranging from corporate fundraising professionals to individual donors.  
- Primarily use automated AI-driven fundraising campaigns, financial tracking, and reporting tools.  

**Requirements:**  
- AI-driven fundraising campaign automation.  
- Real-time tracking of donation impact and allocation.  
- Secure access to donor profiles and payment processing.  
- Transparency tools for financial accountability.  

---

## 3.2 Operating Environment  

The AI-Assisted Disaster Relief platform will operate on the organization’s existing infrastructure, which includes the following hardware and software components:  

### 3.2.1 Hardware  

- **40 application servers**: 64 vCPUs, 256GB RAM each  
- **40 AI/ML inference servers**: 128 vCPUs, 1TB RAM, 8× A100 GPUs each  
- **10 database servers**: 128 vCPUs, 1.5TB RAM  
- **5 caching servers**: 64 vCPUs, 512GB RAM  

### 3.2.2 Software  

The platform will be developed and deployed using the following software stack:  

- **Application Framework**: React 
- **Backend**: Node.js, Python (for AI and machine learning), Java (for real-time processing)  
- **AI/ML Frameworks**: TensorFlow, PyTorch (for machine learning and AI-based predictions)  
- **Database**: MySQL (for relational data management)  
- **Real-Time Data Handling**: Kafka (for managing real-time messaging and updates)  

### 3.2.3 Operating Systems  

The platform will run on **Linux-based operating systems**, with versions like **Ubuntu 20.04 LTS** or **CentOS 8**. These OS versions are stable, secure, and optimized for server environments. The development and deployment environments will be consistent across all servers to ensure compatibility.  

This environment ensures **scalability, high performance, and reliability** for real-time disaster relief operations, with each software component carefully selected to meet the operational requirements of the platform.  
 

---

## 3.3 Design and Implementation Constraints  

### 3.3.1 AI Model Constraints  

- The system does not train AI models locally; instead, it relies on third-party AI services for disaster prediction, resource allocation, and user recognition.  
- AI model customization is limited, as the system must work with pre-trained models provided by external vendors.  
- Accuracy and performance depend on the quality of the external AI services. If an external model is biased, inaccurate, or slow, the system cannot directly improve it.  
- Downtime or API failures from external AI providers may impact real-time disaster predictions or victim identification.  

### 3.3.2 Infrastructure Constraints  

- The 40 application servers and 40 inference servers are used primarily for processing user requests and interacting with AI services, not for local model training.  
- The system must handle high traffic during disaster scenarios, but real-time AI-based decision-making speed depends on external API response times.  
- The architecture should support redundancy and failover mechanisms to prevent service disruption if an AI service is temporarily unavailable.  

### 3.3.3 Budget Constraints  

- The total project budget cannot exceed $1,000,000 CAD.  
- Cloud AI API costs may increase significantly during high usage (e.g., disaster events). The system must manage API calls efficiently to prevent excessive costs.  
- Hardware constraints limit the use of on-premise servers for AI processing, reinforcing dependency on external cloud services.  

### 3.3.4 Time Constraints  

- The MVP must be delivered by March 30, 2025, requiring a rapid integration with external AI models instead of developing custom AI solutions.  
- AI service providers may introduce updates or deprecations, requiring frequent API adjustments within short timelines.  
- AI model testing and validation may be time-consuming due to reliance on external datasets and APIs.  

### 3.3.5 Security and Privacy Constraints  

- Sensitive data (e.g., personal details of disaster victims, or donors) must be encrypted (TLS in transit, AES at rest) to comply with privacy laws.  
- AI model data sharing must be transparent and compliant with GDPR, PIPEDA, and other regulations, ensuring personal data is not misused by third-party providers.  
- External AI models handling user recognition or disaster predictions must have strict access controls to prevent unauthorized use or data breaches.  

### 3.3.6 Offline Mode Limitations  

- The system must support offline functionality in disaster zones, but real-time AI processing will not be available when connectivity is lost.  
- Cached AI data (e.g., last known disaster risk levels) may be used temporarily, but updates will only sync once connectivity is restored.  
- Satellite image processing and AI-driven resource allocation cannot function offline, limiting decision-making in isolated areas.  

### 3.3.7 External AI Model Limitations  

- Disaster prediction models depend on third-party sources like NASA, ESA, or weather agencies, which may have delays or inaccuracies.  
- User recognition models may have biases or fail under poor lighting, extreme conditions, or when dealing with diverse populations.  
- AI-driven resource allocation models may struggle with real-world unpredictability (e.g., sudden influx of refugees, infrastructure failures).  
- Fallback mechanisms (e.g., manual overrides for predictions) are required to handle AI failures or inaccuracies.  
 
---

## 3.4 Assumptions and Dependencies  

### 3.4.1 Third-Party AI  

**Assumption:** AI model providers will release regular updates while maintaining backward compatibility.  
**Dependency:** The system depends on continuous AI improvements. If model updates introduce breaking changes, the project may require reengineering efforts.  


### 3.4.2 Infrastructure and Hosting  

**Assumption:** The 40 application servers and 40 inference servers will be sufficient to handle peak disaster workloads.  
**Dependency:** The system relies on cloud scaling capabilities. If more resources are needed, additional servers must be provisioned without exceeding the budget.  

**Assumption:** Internet connectivity in disaster zones will be available at least in critical locations.  
**Dependency:** The system depends on mobile networks, Starlink, or emergency satellite communications to function effectively. If internet access is cut off, real-time updates will be delayed or lost.  


### 3.4.3 Data Availability and Accuracy  

**Assumption:** Data from NASA, ESA, NOAA, and other weather agencies will be accurate and frequently updated.  
**Dependency:** The system depends on external data feeds for disaster prediction. If data updates are delayed, AI predictions may be unreliable.  

**Assumption:** Government agencies will collaborate by sharing real-time data about affected regions and available resources.  
**Dependency:** The project requires ongoing partnerships with these entities. If access is restricted or inconsistent, the system may be unable to track resource availability in real-time.  


### 3.4.4 Regulatory and Compliance Factors  

**Assumption:** The system will comply with privacy regulations (GDPR, PIPEDA, etc.) and will not face unexpected restrictions on AI data processing.  
**Dependency:** The project requires legal approval for user recognition and victim tracking. If regulations tighten or governments ban such AI applications, the project may need major redesigns or alternative solutions.  

**Assumption:** Government agencies will support and approve AI-driven disaster response.  
**Dependency:** The project relies on legal clearance for using AI models in disaster response. If governments withdraw support, the system’s adoption may be limited.  


### 3.4.5 Budget and Timeline Constraints  

**Assumption:** The $1M budget will cover development, infrastructure, AI services, and maintenance.  
**Dependency:** The project depends on cost-efficient cloud services and affordable AI licensing. If costs exceed expectations, the team may have to scale down features or seek additional funding.  


### 3.4.6 End-User Accessibility and Usage  

**Assumption:** Target users (disaster response teams) will adopt the system and find it useful.  
**Dependency:** The system requires training and onboarding for field workers. If users fail to adopt the system, the impact of the project will be limited.  

**Assumption:** Users will have basic technical literacy to navigate the platform.  
**Dependency:** If disaster response teams struggle with AI-driven tools, usability training must be provided, increasing the time-to-adoption.  

**Assumption:** Mobile and satellite connectivity will be available in most disaster zones.  
**Dependency:** If communication infrastructure fails, real-time updates may be disrupted, reducing the system’s effectiveness.  

---
## 3.5 Glossary of Terms  

| **Term / Abbreviation** | **Definition** |
|-------------------------|--------------|
| **AI-Assisted Disaster Relief** | A technology-driven approach to disaster response that leverages artificial intelligence to enhance efficiency, accuracy, and effectiveness in crisis management. |
| **IDRPN** | International Disaster Response and Prevention Network: A global organization focused on natural disaster prevention, relief, and recovery using AI-based solutions. |
| **Disaster Assessment** | The process of evaluating the impact and extent of a natural disaster to determine necessary response efforts. |
| **Real-Time Monitoring** | Continuous tracking of disasters using AI to provide instant updates and situational awareness. |
| **Resource Allocation** | AI-driven distribution of resources (food, water, medical aid) to affected areas based on priority and demand. |
| **Predictive Analytics** | Use of AI to forecast disaster impacts, enabling proactive planning and intervention. |
| **Cloud-Based Infrastructure** | Scalable remote computing environment for processing and storing disaster-related data. |
| **Data Privacy and Security** | Compliance with regulations (GDPR, PIPEDA) to ensure ethical handling of user data. |
| **Interoperability** | System’s ability to integrate and share data with regional/global disaster response networks. |
| **Scalability** | The system’s capability to handle increased data and users during large-scale disasters. |
| **Ethical AI Use** | Guidelines ensuring fairness, transparency, and lack of bias in AI-driven decision-making. |
| **Offline Functionality** | Platform’s ability to operate in areas with limited/no internet connectivity. |
| **Emergency Shelters** | Temporary housing locations optimized by AI based on real-time data. |
| **AI Model Constraints** | Limitations due to reliance on third-party AI services for predictions and resource allocation. |
| **Infrastructure Constraints** | Restrictions on server capabilities and real-time processing speeds. |
| **Budget Constraints** | Financial limitations on hardware, cloud services, and AI licensing. |
| **Time Constraints** | Project deadlines impacting AI integration and system deployment. |
| **Security and Privacy Constraints** | Requirements for encryption and legal compliance in handling sensitive data. |
| **External AI Model Limitations** | Risks from third-party AI dependencies (e.g., biases, delays, inaccuracies). |
| **Third-Party AI Services** | External providers of AI models for tasks like disaster forecasting. |
| **AI-Driven Fundraising** | Automated, personalized fundraising campaigns powered by AI. |
| **Disaster Impact Reports** | AI-generated analyses of disaster severity, affected populations, and resource needs. |
| **Automated Resource Distribution** | AI-assisted allocation of aid based on priority needs and availability. |
| **AI-Assisted Family Reunification** | Use of AI to reconnect displaced individuals with their families. |



---
## 3.6 References  


Imran, M., Castillo, C., Lucas, J., Meier, P., & Vieweg, S. (2014). AIDR: Artificial Intelligence for Disaster Response. Proceedings of the 23rd International Conference on World Wide Web, 159–162. https://doi.org/10.1145/2567948.2577034

Huang, C., Wang, Y., & Li, X. (2020). Applications of Artificial Intelligence in Natural Disaster Management. Natural Hazards Research, 1(1), 21–31. https://doi.org/10.1016/j.nhres.2020.06.001

Yadav, V., & Maan, S. (2020). Facial Recognition System for Disaster Victim Identification Using Deep Learning. International Journal of Advanced Computer Science and Applications, 11(5), 560–565. https://doi.org/10.14569/IJACSA.2020.0110570

Team 1. (2025). *AI-Assisted Disaster Relief: International Disaster Response and Prevention Network (IDRPN)* [Request for Proposal, Version 2.1]. January 19, 2025.  


<br>
<br>
<br>

---
# 4.0 System Features
This section outlines the key features of the system, focusing on the functionality that supports people during disaster response. Each feature is described in detail, including its purpose, priority, and specific functional requirements.

## 4.1 Family Reunification
This section provides an overview of the family reunification feature, explaining its importance and prioritization within the system. It highlights how the feature supports rescue workers and families in locating missing persons efficiently.

### 4.1.1 Description and Priority
Family reunification is one of the core features of the system, designed to help reconnect missing individuals with their families during and after a disaster. This feature leverages AI-driven facial recognition and survivor data registration to streamline the matching process and ensure rapid communication between rescue workers and family members.
<br>
- **Priority: High**

### 4.1.2 Functional Requirements

#### 4.1.2.1 Survivor Registration
**FR-1:** The system shall allow rescue workers to input survivor details, including full name (if known) or temporary ID (e.g., "Unknown_001"), age, gender, physical description and location found. 
 - Rationale: Capturing comprehensive survivor details is essential for effective tracking and family reunification. 
 - Backward Traceability: Derived from client meeting on January 22, 2025, where client emphasized the need for detailed survivor profiles. 
 - Forward Traceability: Verified by testing survivor registration workflows and ensuring all fields are captured and stored correctly.

**FR-2:** The system shall allow rescue workers to mark fields as "Unknown" if information is unavailable. 
 - Rationale: In disaster scenarios, complete information may not always be available. This ensures flexibility in data collection without compromising the registration process. 
 - Backward Traceability: Derived from client meeting on January 23, 2025, where rescue workers highlighted the need for flexibility in data entry. 
 - Forward Traceability: Verified by testing incomplete form submissions and ensuring the system accepts "Unknown" entries without errors. 

**FR-3:** The system shall allow rescue workers to capture or upload a clear facial image of the survivor. 
 - Rationale: Facial images are critical for AI-assisted family reunification and survivor identification. 
 - Backward Traceability: Derived from RFP Section 2 (Family Reunification) and designer meeting on January 27, 2025, where facial recognition was identified as a key feature. 
 - Forward Traceability: Verified by testing image upload functionality and ensuring images are stored securely and linked to the correct survivor profile. 

**FR-4:** The system shall display a consent form for data sharing, allowing survivors to select "Yes" or "No" for sharing data with organizations and using facial recognition for matching. 
 - Rationale: Ensures compliance with privacy regulations and respects survivors' rights to control their data. 
 - Backward Traceability: Derived from RFP Section 2 (Family Reunification) and client meeting on January 22, 2025, where privacy concerns were discussed. 
 - Forward Traceability: Verified by testing consent form display and ensuring selections are recorded accurately in the database.

**FR-5:** If consent is withdrawn post-registration, the system shall delete data along with facial images, halting further matching. 
 - Rationale: Ensures survivors can withdraw consent at any time, aligning with privacy regulations. 
 - Backward Traceability: Derived from client meeting on January 22, 2025, where consent withdrawal was discussed as a critical feature. 
 - Forward Traceability: Verified by testing consent withdrawal and ensuring data deletion and image removal. 

#### 4.1.2.2 AI Matching and Notification

**FR-6:** The system shall prioritize matches based on confidence scores. 
 - Rationale: Ensures the most likely matches are addressed first, improving efficiency. 
 - Backward Traceability: Derived from designer meeting on January 27, 2025, where match prioritization was identified as a key requirement. 
 - Forward Traceability: Verified by testing match prioritization logic.

**FR-7:** The system shall flag low-confidence matches for manual review. 
 - Rationale: Ensures potential matches are not overlooked, even if confidence is low. 
 - Backward Traceability: Derived from client meeting on January 23, 2025, where manual review of low-confidence matches was requested. 
 - Forward Traceability: Verified by testing flagging of low-confidence matches.

**FR-8:** The system shall send real-time notifications to the assigned rescue worker when a potential match is identified. 
 - Rationale: Ensures timely action on potential matches. 
 - Backward Traceability: Derived from RFP Section 2 (Real-Time Rescue and Resource Management) and client meeting on January 22, 2025, where real-time notifications were discussed. 
 - Forward Traceability: Verified by testing notification delivery.

**FR-9:** Notifications shall include essential details (e.g., survivor ID, missing person’s name, confidence score). 
 - Rationale: Provides rescue workers with the necessary information to act on potential matches. 
 - Backward Traceability: Derived from client meeting on January 23, 2025, where detailed notifications were requested. 
 - Forward Traceability: Verified by testing notification content.

**FR-10:** The system shall escalate notifications to a backup rescue worker if the primary worker is unavailable. 
 - Rationale: Ensures no potential match is overlooked due to unavailability of the primary worker. 
 - Backward Traceability: Derived from client meeting on January 22, 2025, where notification escalation was discussed. 
 - Forward Traceability: Verified by testing escalation logic.

**FR-11:** The system shall allow the rescue worker to review and manage duplicate entries flagged by AI.
- Rationale: Ensures data integrity and prevents redundant rescue efforts by providing human verification of AI-identified duplicates.
- Backward Traceability: Derived from client meeting on March 18, 2025, where duplicate entry management was discussed.
- Forward Traceability: Verified by testing the duplicate review and resolution process.

#### 4.1.2.3 Survivor Status Management 

**FR-12:** The system shall allow rescue workers to update survivor status (e.g., "Unmatched" or "Matched"). 
 - Rationale: Provides a clear overview of survivor statuses for rescue teams. 
 - Backward Traceability: Derived from client meeting on January 22, 2025, where status management was identified as a key requirement. 
 - Forward Traceability: Verified by testing status update functionality.

**FR-13:** The system shall allow a friend or family member to report a missing person by entering the required details (name, age, gender, last seen location, image, and their own contact information) through a simple form. 
 - Rationale: Enables quick reporting of missing persons, accelerating the reunification process. 
 - Backward Traceability: Derived from RFP Section 2 (Family Reunification) and client meeting on January 23, 2025, where missing person reporting was discussed. 
 - Forward Traceability: Verified by testing missing person report submission. 
 
### 4.1.3 Use Cases for Family Reunification

#### Use Case Diagram

<div align="center">
  <img src="rd-diagrams/uc-diagram-1.png" alt="use-case-diagram">
</div>
<div align="center">
Family Reunification Use Case Diagram
</div>

##### Description
This use case diagram represents the **Family Reunification** process, where various actors participate in identifying and reuniting lost individuals with their families after a disaster. The system leverages AI-based facial recognition to facilitate the matching process efficiently.

##### **Actors**
- **Survivor**: A recovered individual who provides or withdraws consent for AI-based identification.
- **Rescue Worker**: A staff member responsible for registering survivors, updating their status, reviewing duplicate entries, and handling notifications.
- **Friend/Family Member**: A person who reports a missing individual.
- **Backup Rescue Worker**: A supporting staff member who assists in case of escalated notifications or additional verification requirements.

##### **Key Use Cases**
- **Provide Consent**: The survivor consents to the use of AI facial recognition for identification.
- **Withdraw Consent**: The survivor revokes permission, stopping further use of AI matching.
- **Register Survivor**: A rescue worker registers a recovered individual into the system.
  - *Includes*: **Capture/Upload Facial Image** – A required step to ensure AI matching can be performed.
  - *Extends*: **Mark Fields as Unknown** – If certain details about the survivor are unavailable.
- **Flag Low-Confidence Matches**: A rescue worker reviews and flags AI matches with insufficient confidence scores for further verification.
- **Update Survivor Status**: A rescue worker updates the status of a registered survivor (e.g., reunited, still missing, pending verification).
- **Review Duplicate Entries**: The system or rescue worker checks for duplicate registrations to avoid redundancy.
- **Receive Real-Time Notification**: The rescue worker gets notified when a match is found.
- **Report Missing Person**: A friend or family member reports a missing individual to the system.
- **Escalate Notification**: If necessary, a backup rescue worker handles urgent or complex cases.

##### **Relationships**
- **Includes**: The **Capture/Upload Facial Image** use case is a mandatory step when registering a survivor.
- **Extends**: The **Mark Fields as Unknown** use case applies when certain details are unavailable.

---

| ID and Name | UC - 1 Survivor Match and Notification |
| ----------- | -------------- |
| Created By: | Team-2 |
| Date Created: | 02/12/2025  |
| Primary Actor: | Rescue Worker |
| Description: | Rescue workers receive real-time notifications when the AI system identifies a potential match between a registered survivor and a missing person. Notifications are sent exclusively to the assigned rescue worker. The system uses AI-assisted facial recognition to identify potential matches and notifies the rescue worker in real-time. |
| Trigger: | The AI system detects a match between a registered survivor and an existing missing person report. |
| Preconditions: | - Survivor profiles are registered in the system with facial images and relevant details. <br> - Missing persons’ data is available. <br> - AI matching is enabled and operational, with the facial recognition process actively scanning for matches. <br> - The rescue worker is logged into the system and has the necessary permissions to receive match notifications. |
| Postconditions: | - The rescue worker receives a real-time notification about a potential match. <br> - The survivor’s status is updated (e.g., "Potential Match," "Matched," "Awaiting Confirmation"). <br> - The rescue worker takes appropriate action based on the verification of the match. |
| Normal Flow: | 1. The system continuously scans the registered survivor database using AI facial recognition. <br> 2. A potential match is identified based on facial similarity. <br> 3. The system generates a real-time notification with survivor/missing person details and sends it to the assigned rescue worker. <br> 4. The rescue worker reviews the matched profile and verifies the accuracy of the match. <br> 5. If confirmed, the survivor’s status is updated (e.g., "Matched"). <br> 6. If not confirmed, the match is marked as "False Positive." <br> 7. The system logs the match and records any further actions taken. |
| Alternate Flows: | - AF-1: Multiple Matches – Notifications sent for each match, prioritized by confidence score. <br> - AF-2: Rescue Worker Unavailable – Notification escalated to backup worker. <br> - AF-3: Partial Match – Flagged for manual review if confidence score is low. <br> - AF-4: Incorrect Match – The rescue worker rejects the match, prompting the AI to refine future searches. <br> - AF-5: Additional Verification Needed – The rescue worker requests further checks (e.g., family confirmation) before confirming the match. |
| Exceptions: | - E1: Notification Failure – System retries or switches communication channels. <br> - E2: System Error – Manual matching initiated. <br> - E3: Data Conflict – Flagged for manual verification. <br> - E4: AI Failure – The AI system fails to find a match despite multiple attempts. <br> - E5: System Downtime – Technical failures prevent real-time notifications. <br> - E6: Incomplete Data – Victim's registration details are incomplete, leading to data conflicts. |
| Priority: | High |
| Frequency of Use: | Continuous during active disaster response. |
| Business Rules: | - Notifications are sent only to the assigned rescue worker. <br> - Low-confidence matches trigger manual review. <br> - Notifications include essential details only. <br> - Rescue workers must acknowledge notifications within a set time frame. <br> - Victim registration must include consent to use AI for matching. <br> - AI matching thresholds must maintain a high accuracy level to reduce false positives. |
| Other Information: | Rescue workers can customize notification preferences. The system logs all notifications and match attempts for audit and future improvements. |
| Assumptions: | - Rescue workers have access to devices and internet connectivity to receive real-time notifications. <br> - AI matching is accurate enough to minimize false positives. <br> - Missing persons’ data is reliable and updated. <br> - The victim is already registered in the system. <br> - AI-based facial recognition is capable of performing reliable matches. |

---

| ID and Name | UC - 2 Survivor Registration |
| ----------- | -------------- |
| Created By: | Team-2 |
| Date Created: | 02/12/2025 |
| Primary Actor: | Rescue Workers |
| Description: | Rescue workers register stabilized survivors into the system, capturing critical details (e.g., name, location) and uploading images for AI matching. The process includes obtaining explicit consent from survivors to share data, with privacy controls for sensitive information. |
| Trigger: | A rescue worker stabilizes a survivor and, with their consent, registers them into the system to enable identification and reunification with families. |
| Preconditions: | 1. The rescue worker has access to the registration system (online or offline mode) on a camera device. <br>2. The survivor is conscious, stabilized to provide consent. |
| Postconditions: | 1. The survivor's profile is created in the system with the status "Unmatched." <br>2. Consent status is recorded as Granted. <br>3. The recovered individual's information is registered in the system. <br>4. AI initiates matching with missing persons using the survivor's data. <br>5. A unique registration ID is created for tracking the recovered individual. |
| Normal Flow: | 1. Rescue worker selects "Register Survivor" in the system. <br>2. System prompts for survivor details: Full name (if known) or temporary ID (e.g., "Unknown_001"). Age, gender, physical description, and location found. <br>3. Rescue worker captures/upload a clear facial image of the survivor. <br>4. System displays a consent form for data sharing: Survivor selects Yes/No to consent for image/data storage and matching. <br>5. Rescue worker confirms submission. <br>6. System generates a unique survivor ID, stores data securely, and flags the profile for AI matching. <br>7. Rescue worker receives confirmation: "Survivor registered successfully." |
| Alternate Flows: | - AF-1: Partial Information: If survivor details are incomplete, the system allows registration with "Unknown" fields (e.g., "Name: Unknown"). <br>- AF-2: Edit Before Submission: Rescue worker reviews and edits survivor details/images before final submission. <br>- AF-3: Consent Withdrawn: Survivor revokes consent post-registration; system deletes data and removes face images which halts matching. |
| Exceptions: | - E1: System Offline: Rescue worker saves data locally and syncs when connectivity is restored. <br>- E2: Invalid Image Quality: System rejects blurry/dark images and prompts retake. <br>- E3: Duplicate Entry: System alerts if a similar Survivor profile already exists (based on AI image matching). |
| Priority: | High |
| Frequency of Use: | Continuous during active disaster response, with moderate frequency each time a recovered individual is processed and registered. |
| Business Rules: | - Consent must be explicitly obtained before data is stored or shared. <br>- Sensitive data (e.g., health condition) is encrypted and visible only to authorized personnel. <br>- Images must meet minimum quality standards (resolution, lighting) for AI matching. <br>- Data syncs to central servers in real time (if connectivity permits). |
| Other Information: | - Privacy controls allow survivors to limit which organizations/individuals can view their data. <br>- Rescue workers can update survivor status (e.g., "Matched," "Deceased") post-registration. <br>- The system should support clear photographs for face recognition accuracy. <br>- System downtime should be minimized to avoid delays in the registration process. |
| Assumptions: | - Rescue workers are trained to use the registration system. <br>- Connectivity is intermittently available during disasters. <br>- Survivors understand the purpose of data collection. |


### 4.1.4 User Stories

| US# | User Story | Acceptance Criteria |
|-----|------------|--------------------|
| US 1.1 | As a Family Member, I want to upload key identifiable attributes of my missing family member, such as date of birth and a facial image, so that AI can accurately find a potential match. | The system allows family members to upload identifiable attributes (e.g., date of birth, facial image), which are stored securely and linked to the missing person’s profile. The AI primarily uses the facial image to identify potential matches. |
| US 1.2 | As a Rescue Worker, I want to receive real-time notifications when a potential match is found so that I can quickly verify the match. | Notifications are delivered in real-time to the assigned rescue worker, including survivor ID, missing person’s name, and confidence score, with an option for the worker to acknowledge them within a set time frame. |
| US 1.3 | As a Rescue Worker, I want to input survivor details (full name (if known) or temporary ID (e.g., "Unknown_001"), age, gender, physical description and location found), so that the survivor can be registered in the system for matching. | The system allows rescue workers to input survivor details (full name (if known) or temporary ID (e.g., "Unknown_001"), age, gender, physical description and location found), including optional fields, which are stored securely and linked to the survivor’s profile, flagging it for AI matching upon registration. |
| US 1.4 | As a Rescue Worker, I want to mark fields as "Unknown" if I don’t have complete information, so that I can still register the survivor without delaying the process. | The system allows rescue workers to mark fields as "Unknown" when information is unavailable, enabling registration to proceed with incomplete data while clearly indicating "Unknown" fields in the survivor profile. |
| US 1.5 | As a rescue worker, I want to capture and upload a clear facial image along with the survivor's physical details, so that the AI can accurately match them with family-provided photos. | The system allows rescue workers to upload clear facial images that meet minimum quality standards (resolution, lighting), which are securely stored and linked to the survivor’s profile for AI matching. |
| US 1.6 | As a Survivor, I want to provide or deny consent for my data to be stored and used for matching, so that I have control over my personal information. | The system displays a consent form with "Yes" or "No" options, records and stores consent status securely, and only uses data for matching if consent is granted. |
| US 1.7 | As a Survivor, I want my data to be deleted if I withdraw consent, so that my information is no longer used for matching. | The system deletes data and removes facial images upon consent withdrawal, halts AI matching for the survivor, and displays a confirmation message. |
| US 1.8 | As a rescue worker, I want to see the confidence level of the AI's face match, so that I can assess whether the match is strong enough to share with the family or if further verification is needed. | The system displays confidence scores for each potential match, flags low-confidence matches for manual review, and allows rescue workers to verify or reject matches based on confidence scores. |
| US 1.9 | As a Rescue Worker, I want to update the survivor’s status to "Matched" if a match is confirmed, so that the survivor can be reunited with their family. | The system allows rescue workers to update survivor status (e.g., "Matched," "Unmatched"), logs status updates for audit purposes, and notifies families when a match is confirmed. |
| US 1.10 | As a Rescue Worker, I want to mark a match as 'False Positive' or report errors in AI match results, so that the system can learn, refine its matching algorithms, and improve the process for future cases. | The system allows rescue workers to mark matches as "False Positive," logs false positives for AI algorithm refinement, and enables workers to provide feedback on match accuracy. |
| US 1.11 | As a Rescue Worker, I want the system to send me real-time notifications when a potential match is identified, so that I can take immediate action. | The system sends real-time notifications to the assigned rescue worker, including essential details (e.g., survivor ID, missing person’s name, confidence score), and allows workers to acknowledge notifications within a set time frame. |
| US 1.12 | As a Rescue Worker, I want notifications to include essential details (e.g., survivor ID, missing person’s name, confidence score), so that I can quickly assess the match. | Notifications include survivor ID, missing person’s name, and confidence score, allow rescue workers to view additional details by clicking on the notification, and are stored for future reference. |
| US 1.13 | As a rescue worker, I want the system to notify me if the survivor is already registered, so that I can avoid creating duplicate records. | The system alerts rescue workers if a similar survivor profile already exists, flags duplicate entries for review, and allows workers to merge or update duplicate profiles. |
| US 1.14 | As a friend or family member, I want to provide details and consent to store photos of a missing person, so rescue workers can contact me if they find a match and use the photos for future face matching. | The system allows family members to report missing persons with details and photos, obtains consent for using photos in AI matching, and notifies family members if a match is found. |
| US 1.15 | As a Backup Rescue Worker, I want to receive escalated notifications if the primary rescue worker is unavailable, so that no matches are missed. | The system escalates notifications to a backup rescue worker if the primary worker is unavailable, with configurable escalation rules, and ensures backup workers receive the same notification details as the primary worker. |
---
### 4.1.5 Storyboards for Family Reunification

### 4.1.5.1 Home Screen for Family Reunification

<div align="center">
  <img src="rd-prototype/prototype-fr/fr-home.png" alt="use-case-diagram">
</div>
<div align="center">
Home Screen for Family Reunification
</div>

#### Description:
The Home Screen serves as the entry point for rescue workers to access the Family Reunification feature. It is designed to be intuitive, fast, and provide quick access to relevant disaster information.

#### Latest Updates Section

##### Purpose:
Display real-time updates on ongoing disasters and rescue operations.

##### Content:
- **Disaster Type**: e.g., wildfire, earthquake, flood, etc.
- **Location**: The geographical area affected by the disaster.

##### User Action:
1. Rescue workers click on the **"Latest Updates"** section to view a list of nearby disasters.
2. From the list, the rescue worker selects a specific disaster or rescue operation to focus on.

#### Family Connect Option

After selecting a disaster, the rescue worker clicks on the **"Family Connect"** option to access the Family Reunification feature.

---

### 4.1.5.2 Reporting Section

<div align="center">
  <img src="rd-prototype/prototype-fr/fr-report.png" alt="use-case-diagram">
</div>
<div align="center">
Reporting Section for Family Reunification
</div>

#### Description:
The Reporting Section is where rescue workers and family members interact with the system to report survivors or missing persons. It is divided into three main options: Report Survivors, Match Updates, and Match History.

#### Report Survivors

##### Purpose:
Allow rescue workers to register survivors they have found.

##### User Flow:
1. Rescue worker clicks on **"Report Survivors."**
2. They are taken to a **Survivor Report Form** where they input details such as:
   - **Survivor’s name** (if known) or temporary ID.
   - **Age**, **gender**, **physical description**, and **injuries**.
   - **Location** where the survivor was found.
   - Upload a **clear facial image** of the survivor.
   - Obtain **consent** from the survivor for data sharing and AI matching.
3. Once the form is submitted, the system sends the data to the AI for matching.

##### AI Notification:
While waiting for AI results, the system may receive a missing person report from a family member or friend.

#### Match Updates
- **Purpose**: Provide real-time updates on potential matches between reported survivors and missing persons.
- **User Action**: Rescue workers can check for updates on potential matches.

#### Match History
- **Purpose**: Maintain a record of all matches made by the system.
- **User Action**: Rescue workers can review past matches for reference.

---

### 4.1.5.3 Matching by AI

<div align="center">
  <img src="rd-prototype/prototype-fr/fr-match.png" alt="use-case-diagram">
</div>
<div align="center">
Match Results by AI
</div>

#### Description:
The AI Matching process is the core of the Family Reunification feature. It uses facial recognition and other data to match survivors with missing persons.

#### AI Matching Process

##### Purpose:
Match survivors with missing persons using AI-powered facial recognition.

##### User Flow:
1. The AI scans the survivor’s facial image and compares it with missing person reports.
2. If a match is found, the system sends a notification to the assigned rescue worker or a backup worker if the primary is unavailable.
3. The notification includes:
   - **Survivor ID**.
   - **Missing person’s name** (e.g., Derek B).
   - **Confidence score** (e.g., 91%).
   - **Contact details** of the missing person’s family or friend.
4. The rescue worker reviews the match details, including the confidence score and level.
5. Based on the information, the rescue worker can:
   - Confirm the match: Mark the survivor as "Matched" and initiate reunification.
   - Flag as unmatched: If the match is incorrect, flag it as "Unmatched".
   - Request further verification: If the confidence score is low, AI will flag the match for manual review by rescue worker.

     
---


<br>
<br>
<br>

## 4.2 Real-Time Resource Management
This section provides an overview of the real-time resource management feature, explaining its importance and prioritization within the system. It highlights how the feature supports rescue workers and government administrators track and manage resources during natural disasters.

### 4.2.1 Description and Priority
Real-Time Resource Management is a critical feature that enables efficient allocation of rescue resources during natural disasters. By integrating real-time satellite imagery, social media updates, and AI-driven analytics, the feature provides a comprehensive view of disaster-affected areas, ensuring informed decision-making. This feature enhances situational awareness for rescue workers and government administrators, improving coordination and optimizing disaster response operations.
<br>
- **Priority: High**

### 4.2.2 Functional Requirements

**RM-1:** The system shall use real-time satellite imagery and AI analytics to evaluate the severity of incidents and determine the resources necessary for each disaster-affected region.  
- Rationale: Supports rapid response and reduces the assessment time of disasters.  
- Backward Traceability: Derived from Section 3 of the RFP and feedback from the Client meeting on Feb 05, 2025.  
- Forward Traceability: Verified through comparing a system-generated resource list to expert-determined resource allocations.  

**RM-2:** The system shall provide an interactive real-time map to visualize the disaster-affected regions.  
- Rationale: Improves situational awareness and helps visualize data for rescue workers and government administrators.  
- Backward Traceability: Derived from designer meeting on Feb 11, 2025, where we discussed changes based on client feedback from Feb 05, 2025.  
- Forward Traceability: Verified through UI testing, ensuring smooth navigation, accurate disaster region visualization, and real-time updates.  

**RM-3:** The system shall display real-time information about each active disaster such as severity and available resources
- Rationale: Disasters are dynamically changing, and data must be up to date to react sensibly.  
- Backward Traceability: Derived from designer meeting on Feb 11, 2025.  
- Forward Traceability: Verified through system integration testing to ensure real-time disaster data is accurately retrieved, processed, and displayed.  

**RM-4:** The system shall integrate and process real-time social media to extract disaster-related updates and status of disaster relief.  
- Rationale: Ensures timely and real-time updates of ongoing disasters.  
- Backward Traceability: Derived from RFP and client meeting on Feb 05, 2025.  
- Forward Traceability: Verified by testing system accuracy in extracting and categorizing disaster-related updates from social media feeds.  

**RM-5:** The system shall provide filtering options on the map, allowing users to view specific information such as resource distribution and active rescue teams.  
- Rationale: Enhances usability and efficiency in decision-making.  
- Backward Traceability: Derived from designer meeting on Feb 25, 2025.  
- Forward Traceability: Verified through functional testing to ensure filtering options correctly display specific information.  

**RM-6:** The system shall log all actions related to resource updates, requests, and allocations.  
- Rationale: Maintains accountability and auditability.  
- Backward Traceability: Derived from designer meeting on Feb 25, 2025.  
- Forward Traceability: Verified by reviewing system logs to ensure all actions are accurately recorded with timestamps, user details, and action descriptions.  

**RM-7:** The system shall generate automated alerts for rescue workers when resource levels drop below critical thresholds.  
- Rationale: Enables proactive resource replenishment.  
- Backward Traceability: Derived from designer meeting on Feb 25, 2025.  
- Forward Traceability: Verified by simulating resource depletion scenarios and ensuring that automated alerts are generated and delivered in real-time.  

**RM-8:** The system shall notify rescue workers and government administrators when a new high-priority disaster zone is identified.  
- Rationale: Ensures swift action in the most affected areas.  
- Backward Traceability: Derived from designer meeting on Feb 25, 2025.  
- Forward Traceability: Verified by simulating the identification of a high-priority disaster zone and ensuring that notifications are sent in real-time.  

### 4.2.3 Use Cases
To be determined in future iterations.

### 4.2.4 User Stories
| US# | User Story | Acceptance Criteria |
|-----|------------------|--------------------|
| US 2.1 | As a rescue worker, I want to see the location of nearby resources on a map so that I can retrieve them quickly. | The system displays a map with the location of nearby resources, allowing rescue workers to view and retrieve resources efficiently. |
| US 2.2 | As a rescue worker, I want to visually see the affected areas so that I can plan my response accordingly. | The system provides a visual map of affected areas, enabling rescue workers to assess the disaster scope and plan their response effectively. |
| US 2.3 | As a rescue worker, I want to see real-time availability and location of resources so that I am aware and make use of all available resources during rescue operations. | The system provides real-time updates on resource availability and location, ensuring rescue workers can make informed decisions during operations. |
| US 2.4 | As a rescue worker, I want to request additional resources so that I can get adjusted resource support while on the disaster site. | The system allows rescue workers to request additional resources, with requests sent to the appropriate authorities for immediate action. |
| US 2.5 | As a rescue worker, I want to receive real-time notifications about resource availability so that I can adjust my plans accordingly. | The system sends real-time notifications to rescue workers about resource availability, enabling them to adjust plans dynamically. |
| US 2.6 | As a government administrator, I want the option to manually override resource allocations during emergencies so that critical resources are distributed effectively and no resources are wasted. | The system allows government administrators to manually override resource allocations during emergencies, ensuring critical resources are redirected as needed. |
| US 2.7 | As a government administrator, I want to view available resources (supply and demand) so that I can monitor and ensure that resources are correctly allocated. | The system provides a dashboard for government administrators to view available resources (supply and demand), enabling effective monitoring and allocation. |
| US 2.8 | As a government administrator, I want to navigate a map so that I can monitor and visually understand the disaster areas. | The system provides an interactive map for government administrators to monitor and visually understand disaster areas and resource distribution. |
| US 2.9 | As a government administrator, I want to receive automated alerts when resource levels are critically low so that I can take immediate action. | The system sends automated alerts to government administrators when resource levels are critically low, enabling immediate action to address shortages. |


---
### 4.2.5 Storyboards for Real-Time Resource Management

### 4.2.5.1 Home Screen for Real-Time Resource Management

<div align="center">
  <img src="rd-prototype/prototype-rm/rm-home.png" alt="use-case-diagram">
</div>
<div align="center">
Home Screen for Real-Time Resource Management
</div>

#### Description:
The  Home Screen for Real-Time Resource Management serves as the central hub for both rescue workers and government administrators. It provides a visual overview of the disaster-affected area and allows users to filter resources.

#### Common Home Screen

##### Purpose:
Provide a unified view of the disaster-affected area and available resources.

##### Content:
- **Interactive Map**: Display the affected area with color-coded zones indicating disaster severity:
  - **Red** for critical.
  - **Orange** for high.
  - **Yellow** for moderate.
- **Resource Filters**: Allow users to filter resources by:
  - **Type**: e.g., shelters, food, medical supplies, water.
- **Real-Time Updates**: Show live updates on:
  - Resource availability.
  - Disaster progression.
  - Rescue operations.

#### User Action:
Both rescue workers and government administrators can:
1. Click on the **Latest Updates** section to view a list of ongoing disasters.
2. Select a specific disaster to focus on.
   
---

### 4.2.5.2 Resource Management for a Specific Disaster

<div align="center">
  <img src="rd-prototype/prototype-rm/rm-options.png" alt="use-case-diagram">
</div>
<div align="center">Resource Management for a Specific Disaster
</div>

#### Description:
After selecting a disaster from the Latest Updates section, users can access the Resource Management feature for that specific disaster.

#### Resource Management Section

##### Purpose:
Provide detailed information and management options for resources in the selected disaster area.

##### Content:
- **Resource Overview**: A summary of available resources (e.g., "Shelters: 10 available, 5 at capacity").
- **Resource List**: A table or list of resources with details such as:
  - **Type**: e.g., shelters, food, medical supplies.
  - **Quantity**: Number of units available.
  - **Location**: Geographical location of the resource.

##### User Action:
Both rescue workers and government administrators can view resources, but their capabilities differ:
- **Rescue Workers**:
  - Can view resources.
  - Can request additional supplies.
- **Government Administrators**:
  - Can view resources.
  - Can update resource details.
  - Can allocate resources as needed.

---

### 4.2.5.3 View, Update, and Request Resources

<div align="center">
  <img src="rd-prototype/prototype-rm/rm-features.png" alt="use-case-diagram">
</div>
<div align="center">
View, Update, and Request Resources
</div>

#### Description:

The core functionality of the Resource Management feature allows users to view resources, while government administrators can update resources and rescue workers can request resources.

#### View Resources

##### Purpose:
Provide detailed information about available resources.

##### Content:
- **Resource Details**:
  - **Type**: e.g., food, water, medical supplies.
  - **Quantity**: Number of units available.
  - **Location**: Geographical location of the resource.
- **Resource Alerts**: Notifications for low resource levels or urgent requests.

##### User Action:
- Both rescue workers and government administrators can view resources.
- Only government administrators can update resources.

#### Update Resources (Government Administrators)

##### Purpose:
Allow government administrators to update resource availability and allocation.

##### User Flow:
1. Administrator selects a resource from the list or map.
2. They update the resource details (e.g., quantity available, status).
3. The system updates the resource data in real-time and notifies relevant users.

#### Request Resources (Rescue Workers)

##### Purpose:
Allow rescue workers to request additional resources.

##### User Flow:
1. Rescue worker selects the **"Request Resources"** option.
2. They fill out the section specifying:
   - **Type of resource**.
   - **Quantity needed**.

---

### 4.2.6 Dialog Map for Resource Management

<div align="center">
  <img src="rd-diagrams/dialogm-rm.png" alt="resource-management-dm">
</div>
<div align="center">
Dialog Map for Resource Management
</div>

<br>
<br>

The **Dialog Map for Resource Management** outlines the navigation flow and interactions within the disaster management application. The system is designed for two types of users: **Government Administrators** and **Rescue Workers**, with the key difference being that government admins can **update** resources, while rescue workers can **request** resources.

#### **Flow Key Points**
1. **User Login (Start Point)**  
   - Users log into the system, selecting their respective roles (Government Admin or Rescue Worker).

2. **Home Page**  
   - Acts as the main navigation hub, offering access to:  
     - **Map View**: Displays disaster locations on a map with resources.  
     - **Latest Updates Section**: Provides disaster-related updates and list.  
     - **Home View**: Returns users to the Home Page.  

3. **Latest Updates Section**  
   - Users select a relevant disaster and navigate to the **Selected Disaster Page**.

4. **Selected Disaster Page**  
   - Clicking the **Arrow Button** leads to the **Resource Management Section**.

5. **Resource Management Section**  
   - Users can:  
     - **View Resources**: Check available resource details.  
     - **Request/Update Resources**: Proceed to the next step based on user role:  
       - **Rescue Workers** → Can submit a **resource request**.  
       - **Government Admins** → Can **update and manage** resource availability.  

6. **Request/Update Resources**  
   - **Rescue Workers** can submit requests for resources they need.  
   - **Government Admins** can make changes and update available resources.  

7. **Navigation Backwards**  
   - Users can navigate back to previous sections using **Back Arrow** buttons.

9. **User Logout (End Point)**  
   - Once tasks are completed, users can log out of the system.

---

## 4.3 Automated Fundraising
This section provides an overview of the automated fundraising feature, explaining its importance and prioritization within the system. It highlights how the feature facilitates the creation of fundraising campaigns for natural disasters.

### 4.3.1 Description and Priority

Automated Fundraising is a crucial feature of the system, designed to facilitate the rapid creation and deployment of fundraising campaigns during natural disasters. This feature leverages AI-driven campaign generation and real-time data analysis to ensure timely, relevant, and effective fundraising efforts. By automating key aspects of the fundraising process, the system reduces human intervention, enhances transparency, and maximizes outreach across multiple platforms.
<br>

- **Priority: High**

### 4.3.2 Functional Requirements

#### 4.3.2.1 Fundraising Campaign Generation
**AU-1:** The system shall use generative AI to create personalized fundraising campaigns by analyzing real-time disaster data and user location information, ensuring relevance to the current situation without relying on donor history or past giving patterns.
 - **Rationale:** Automating campaign creation reduces human intervention and ensures timely, relevant appeals.
 - **Backward Traceability:** Derived from client meeting on February 10, 2025, where the need for AI-driven campaign generation was emphasized.
 - **Forward Traceability:** Verified by testing AI-generated campaign workflows and ensuring campaigns are created within two hours of disaster confirmation.

**AU-2:** The system shall allow verified government administrators to review and approve AI-generated fundraising campaigns before deployment.
 - **Rationale:** Ensures accuracy and compliance with organizational standards before campaigns are launched.
 - **Backward Traceability:** Derived from client meeting on February 10, 2025, where the need for human oversight was discussed.
 - **Forward Traceability:** Verified by testing the approval workflow and ensuring campaigns are only deployed after verification.

**AU-3:** The system shall deploy approved fundraising campaigns across multiple social media platforms (e.g., Facebook, Twitter, Instagram) automatically.
 - **Rationale:** Maximizes outreach by leveraging multiple platforms simultaneously.
 - **Backward Traceability:** Derived from RFP Section 3 (Fundraising Automation) and designer meeting on February 15, 2025.
 - **Forward Traceability:** Verified by testing multi-platform deployment functionality.

#### 4.3.2.2 Real-Time Fundraising Updates
**AU-4:** The system shall provide real-time updates on fundraising progress, including funds raised and campaign performance metrics.
 - **Rationale:** Enables government administrators to monitor campaign success and make data-driven decisions.
 - **Backward Traceability:** Derived from client meeting on February 10, 2025, where real-time monitoring was identified as a key requirement.
 - **Forward Traceability:** Verified by testing real-time update functionality and ensuring data accuracy.

#### 4.3.2.3 Campaign Management
**AU-5:** The system shall allow verified government administrators to modify active fundraising campaigns, including updating campaign goals, descriptions, or visuals.
 - **Rationale:** Ensures campaigns remain relevant and effective as disaster situations evolve.
 - **Backward Traceability:** Derived from client meeting on February 10, 2025, where campaign flexibility was emphasized.
 - **Forward Traceability:** Verified by testing campaign modification workflows.

**AU-6:** The system shall allow verified government administrators to close active fundraising campaigns once the target goal is met or the disaster situation is resolved.
 - **Rationale:** Prevents unnecessary fundraising and ensures resources are allocated efficiently.
 - **Backward Traceability:** Derived from client meeting on February 10, 2025, where campaign closure was discussed.
 - **Forward Traceability:** Verified by testing campaign closure functionality.

#### 4.3.2.4 Campaign Analytics and Reporting
**AU-7:** The system shall generate detailed reports on fundraising campaign performance, including funds raised and engagement metrics.
 - **Rationale:** Provides insights for future campaign optimization and decision-making.
 - **Backward Traceability:** Derived from client meeting on February 10, 2025, where analytics and reporting were identified as critical features.
 - **Forward Traceability:** Verified by testing report generation and ensuring data accuracy.

### 4.3.3 Use Cases
To be determined in future iterations.

### 4.3.4 User Stories
| US# | User Story | Acceptance Criteria |
|-----|------------------|--------------------|
| US 3.1 | As a verified government administrator, I want the AI to suggest a campaign title, description, and fundraising goal based on the disaster details, so that I can launch an effective campaign with minimal effort. | The system allows government administrators to input disaster details, and the AI generates a campaign title, description, and fundraising goal, ensuring campaigns are launched quickly and effectively. |
| US 3.2 | As a donor, I want to see fundraising campaigns that are relevant to current disasters and my location, so that I can contribute to causes that matter to me. | The system displays fundraising campaigns relevant to the donor’s location and current disasters, enabling donors to easily find and contribute to meaningful causes. |
| US 3.3 | As a donor, I want to donate securely through a trusted third-party service, so that I can trust my financial information is safe. | The system integrates with a trusted third-party payment service, ensuring secure and seamless donations while protecting donor financial information. |
| US 3.4 | As a government administrator, I want to receive real-time updates on the progress of the fundraising campaign, so that I can monitor its success and adjust strategies if needed. | The system provides real-time updates on campaign progress, including funds raised and donor engagement, allowing officials to monitor and adjust strategies as needed. |
| US 3.5 | As a donor, I want to easily find and donate to campaigns through the app, so that I can contribute without hassle. | The system offers a user-friendly interface for donors to search and view to campaigns, ensuring a seamless donation experience. |
| US 3.6 | As a member of a vulnerable community, I want timely and relevant fundraising campaigns to be created during disasters, so that I can receive the help I need quickly. | The system ensures fundraising campaigns are created promptly during disasters, with relevant details and goals, enabling timely assistance to vulnerable communities. |
| US 3.7 | As a system administrator, I want to ensure that only verified government administrators can create fundraising campaigns, so that fraudulent activities are prevented. | The system verifies government administrators before allowing them to create campaigns, ensuring only authorized users can initiate fundraising efforts. |
| US 3.8 | As a system administrator, I want to monitor the campaigns for compliance and potential misuse, so that the platform remains trustworthy. | The system provides tools for administrators to monitor campaigns for compliance and misuse, ensuring the platform remains secure and trustworthy. |

---
### 4.3.5 Storyboards for Automated Fundraising

### 4.3.5.1 Home Screen for Automated Fundraising

<div align="center">
  <img src="rd-prototype/prototype-af/af-home.png" alt="use-case-diagram">
</div>
<div align="center">
Home Screen for Automated Fundraising
</div>

#### Description:
The Home Screen for Automated Fundraising serves as the entry point for government administrators to create, manage, and monitor fundraising campaigns. It provides a quick overview of ongoing disasters and access to fundraising options.

#### Latest Updates Section

##### Purpose:
Provide government administrators with a centralized view of ongoing disasters and fundraising campaigns.

##### Content:
- **Latest Updates Section**: Display real-time updates on ongoing disasters, including:
  - **Disaster Type**: e.g., wildfire, earthquake, flood.
  - **Location**: Geographical area affected.
  - **Severity**: Level of impact (e.g., critical, high, moderate).
- **Fundraiser Campaigns Option**: After selecting a disaster, administrators can click on the "Fundraiser Campaigns" option to access fundraising features.

##### User Flow:
1. Administrator clicks on the **Latest Updates** section to view a list of nearby disasters.
2. They select a specific disaster or rescue operation from the list.
3. They click on the **Fundraiser Campaigns** option to access the fundraising feature.

---

#### 4.3.5.2 Fundraiser Campaigns Options

<div align="center">
  <img src="rd-prototype/prototype-af/af-options.png" alt="use-case-diagram">
</div>
<div align="center"> Fundraiser Campaigns Options
</div>

#### Description:
After selecting a disaster and clicking on the Fundraiser Campaigns option, administrators are presented with three main options: **Start a New Campaign**, **View and Verify Existing Campaigns**, and **Check Campaign Stats**.

#### Start a New Campaign

##### Purpose:
Allow administrators to create a new fundraising campaign for the selected disaster.

#### User Flow:
1. Administrator clicks on **Start a New Campaign**.
2. They fill in details about the disaster, including:
   - **Campaign Name**.
   - **Platforms**.
   -  **Disaster Area**.
   - **Campaign duration**.
   - **Created By**.
   - **Amount Needed**
4. The AI generates a campaign draft based on the provided details, including:
   - **Campaign title**.
   - **Description**.
   - **Suggested fundraising goal**.
   - **Visuals**: e.g., images, videos.
5. The administrator reviews the AI-generated draft and can make edits if necessary.
6. Once approved, the campaign is launched and distributed across multiple platforms (e.g., social media, email).


#### View and Verify Existing Campaigns

##### Purpose:
Allow administrators to review and verify ongoing or completed fundraising campaigns.

#### User Flow:
1. Administrator clicks on **View and Verify Existing Campaigns**.
2. They see a list of all campaigns related to the selected disaster, including:
   - **Campaign title**.
   - **Fundraising goal**.
   - **Amount raised**.
   - **Campaign status**: e.g., active, completed.
   - **Campaign Stats**
          
---

### 4.3.6 Dialog Map

<div align="center">
  <img src="rd-diagrams/dialog-map-af.png" alt="automated-funds-dm">
</div>
<div align="center">
Dialog Map for Automated Fundraising
</div>

<br>
 This dialog map outlines the user functionality of the automated fundraising feature. To start, any user selects the automated fundraising campaign from the hamburger menu in the app. Once in the list view of the fundraising campaigns, the user can click on a fundraising campaign. On the fundraising campaign, they can either return to the list view or make a donation through a third-party service. 

Government administrators have more privileges than rescue workers. While on the fundraising campaign page, they can make a new edit or edit a saved draft of the fundraising campaign page. At this point, they can choose to cancel, publish the changes, or save them as a draft.   

Additionally, government administrators can generate a new fundraiser from the current fundraising list. By clicking “Generate a Fundraiser”, they can fill out the fundraiser form and either submit it or cancel the fundraiser generation. If the form input is invalid, the end user will receive an error message and return back to the fill in form. When they submit the form, they will have to verify the fundraising campaign view. If they accept the fundraising campaign, they will be brought to the newly created fundraising campaign page; otherwise, they can go back to the fill in fundraiser form page. 
<br>
<br>

# 5.0 Data Requirements

## 5.1 Logical Data Model

![ERD](https://github.com/Uvic-SENG321Spring2025/team2_developer/blob/main/rd-diagrams/entity_relationship_diagram.png)

### Diagram Explanation

### Relationships in the ERD

#### Campaign Email to Fundraising Campaign
- **Relationship Name:** "Is a part of"
- **Relationship Type:** Many-to-One
- **Description:** Each Campaign Email is part of a single Fundraising Campaign. It can be read as "A Fundraising Campaign includes a Campaign Email" or "A Campaign Email is part of a Fundraising Campaign."

#### Fundraising Campaign to Government Admin
- **Relationship Name:** "Created By"
- **Relationship Type:** One-to-Many
- **Description:** A Fundraising Campaign is created by a Government Admin. It can be interpreted as "A Government Admin creates Fundraising Campaigns" or "A Fundraising Campaign is created by a Government Admin."

#### Rescue Worker to Disaster Area
- **Relationship Name:** "Responding To"
- **Relationship Type:** One-to-Many
- **Description:** A Rescue Worker responds to a Disaster Area. It can be interpreted as "A Disaster Area is responded to by a Rescue Worker" or "A Rescue Worker responds to a Disaster Area."

#### Disaster Area to Area Admins
- **Relationship Name:** "Associated With"
- **Relationship Type:** Many-to-One
- **Description:** A Disaster Area is associated with an Area Admin. It can be read as "An Area Admin is associated with Disaster Areas" or "A Disaster Area is associated with an Area Admin."

#### Disaster Area to Resource
- **Relationship Name:** "Needs"
- **Relationship Type:** One-to-Many
- **Description:** A Disaster Area needs multiple Resources, and each Resource can be needed by multiple Disaster Areas. It can be interpreted as "A Disaster Area needs Resources" or "Resources are needed by Disaster Areas."

#### Missing Person to Rescue Worker
- **Relationship Name:** "Submitted By"
- **Relationship Type:** Many-to-One
- **Description:** A missing person is submitted by a Rescue Worker. It can be interpreted as "A Rescue Worker submits a Missing Person" or "Missing Person is submitted by a Rescue Worker."

#### Resource to Disaster Area
- **Relationship Name:** "Is Needed At"
- **Relationship Type:** Many-to-Many
- **Description:** A Resource is needed at multiple Disaster Areas, and each Disaster Area needs multiple Resources. It can be read as "A Resource is needed at Disaster Areas" or "Disaster Areas need Resources."

#### Area Admins to Government Admin
- **Relationship Name:** "Manages"
- **Relationship Type:** One-to-Many
- **Description:** An Area Admin manages multiple Government Admins. It can be interpreted as "A Government Admin is managed by an Area Admin" or "An Area Admin manages Government Admins."


## 5.2 Data Dictionary

| **Data Element**          | **Description**                                                                 | **Composition or Data Type** | **Length** | **Values**                                                                 |
|---------------------------|---------------------------------------------------------------------------------|------------------------------|------------|----------------------------------------------------------------------------|
| **Admin UID**          | The UID of a specific government admin.                                            | String                       | 12         | System-generated sequential integer, beginning with the initials of the object type         |
| **Age**                   | The age of the survivor.                                                        | Integer                      | 3          | Positive integer from 0-130                                                |
| **Amount Available**      | The total amount of a resource available.                                       | Float                        | 10         | Examples: 500.75 liters of water, 120.0 kg of food, 5 shelters             |
| **Amount Raised**         | The total amount raised through fundraising.                                     | Float                        | 10         | Rounded to two decimal places & in USD ($)                                 |
| **Area**                  | The location of the disaster on the map.                                        | String                       | 100        | Format: 41°24'12.2"N 2°10'26.5"E                                           |
| **Area Admins**           | The government administrators for a specific area.                                      | UID <br>+ Admin UID <br>+ Disaster UID    | N/A       | N/A                                                            |
| **Assigned Disaster**     | The disaster that a rescue team is responding to.                               | String                       | 100        | Format: Type + UID (e.g., Wildfire WF1234567)                              |
| **Campaign Email**        | The components of the AI-generated emails for a campaign.                       | UID <br>+ Subject <br>+ Recipients <br>+ Sender <br>+ Content <br>+ Photos | N/A        | N/A                                                                        |
| **Clearance Level**       | The government administrator’s access level to the system.                      | String                       | 20         | Possible Options: Public, Restricted, Confidential                         |
| **Content**               | The content of the fundraising campaign email.                                   | String                       | 10,000     | Any ASCII characters                                                       |
| **Created By**            | The person who initiates the creation of the AI-generated fundraiser.           | String                       | 50         | Format: {First Name}, {Last Name}                                           |
| **Creation Date**         | The time that the fundraising campaign is created.                              | DateTime                     | 19         | Format: YYYY-MM-DD HH:MI:SS                                                |
| **Date Found**            | The time when a survivor is found.                                              | DateTime                     | 19         | Format: YYYY-MM-DD HH:MI:SS                                                |
| **Department**            | The government department.                                                      | String                       | 50         | Any ASCII characters                                                       |
| **Disaster Area**         | The area affected by a disaster.                                                | UID <br>+ Country <br>+ Area <br>+ Type <br>+ Severity <br>+ Government Admins <br>+ Rescue Teams <br>+ Needs Assistance <br>+ Resources Needed                       | N/A        | N/A                                                       |
| **Disaster UID**          | The UID of a specific disaster.                                                 | String                       | 12         | System-generated sequential integer, beginning with the initials of the object type                |
| **Donation Link**         | URL for the third-party service handling transactions.                          | String                       | 255        | Format: https://example.com                                                |
| **Email**                 | The email of any user.                                                          | String                       | 100        | Format: local@domain                                                       |
| **Fundraising Campaign**  | The AI-generated fundraising campaign for the disaster.                         | UID <br>+ Name <br>+ Platforms <br>+ Start Date <br>+ Campaign Status <br>+ Created By  <br>+ Amount <br>+ Disaster Area <br>+ Donation Link | N/A        | N/A                                                                        |
| **Gender**                | Gender of the individual.                                                       | String                       | 10         | Possible Options: Male, Female, Other                                      |
| **Government Admin**      | Government employee interacting with the system.                                | UID <br>+ Name <br>+ Email <br>+ Clearance Level <br>+ Department <br>+ Disaster Area | N/A        | N/A                                                                        |
| **Government Admins**     | Government employees associated with a disaster.                                | Array of Area Admins   | N/A        | N/A                                                                              |
| **Image**                 | Image associated with a missing person.                                         | String                       | 255        | File path or URL                                                           |
| **IsMissing**             | Detemines whether or not a missing person has been matched.                     | Boolean                      | 1          | True, False                                                               |
| **Match Confidence**      | The AI's level of confidence in its matching alorithm's result.                                               | Integer                       | 3       | Range: 0-100                                                       |
| **Missing Person**        | Information of a missing person reported by a rescue worker, friend, or family member.          | UID <br>+ Name <br>+ isMissing <br>+ Match Confidence <br>+ Age <br>+ Gender <br>+ Reported Location <br>+ Image <br>+ Submitted By <br>+ Reporter Contact <br>+ Reported Date <br>+ Found Date | N/A        | N/A                                                                        |
| **Name**                  | Name of the fundraising campaign.                                               | String                       | 50         | Any ASCII characters                                                       |
| **Photos**                | Photos used in the fundraising campaign.                                        | String                       | 255        | File path or URL                                                           |
| **Platforms**             | Platforms where the fundraising campaign will be advertised.                    | String                       | 255        | Any ASCII characters                                                       |
| **Recipients**            | The people receiving the fundraising campaign emails.                           | String                       | 100        | Format: local@domain                                                       |
| **Needs Assistance**      | Determines whether additional support is required for a disaster.               | Boolean                      | 1          | True, False                                                                |
| **Rescue Team**           | Information about a rescue team responding to a disaster.                       | UID <br>+ Members <br>+ Assigned Disaster <br>+ Team Lead | N/A        | N/A                                                                        |
| **Rescue Teams**          | List of rescue teams responding to a disaster.                                  | Array of Rescue Teams        | N/A        | N/A                                                                        |
| **Rescue Worker**         | A member of a rescue team.                                                      | UID <br>+ Name <br>+ Email <br>+ Primary Role <br>+ Assigned Disaster   | N/A        | N/A                                                                        |
| **Resource**              | Information about a resource needed in a disaster.                              | UID <br>+ Type <br>+ Amount Available | N/A        | N/A                                                                        |
| **Resources Needed**      | The resources needed for a disaster.                                            | JSON (Array of Resources)    | N/A        | N/A                                                                        |
| **Reported Date**         | The date a missing person was reported.                                         | DateTime                     | 19         | Format: YYYY-MM-DD HH:MI:SS                                                |
| **Reported Location**         | The location that a missing person was reported.                                         | String                    | 100        | Format: 41°24'12.2"N 2°10'26.5"E                                               |
| **Reporter Contact**      | The contact details of the person reporting the missing person.                 | String                       | 100        | Format: local@domain                                                       |
| **Sender**                | The email sending the fundraising campaign.                                     | String                       | 100        | Format: local@domain                                                       |
| **Severity**              | The disaster’s severity level.                                                  | String                       | 20         | Possible Options: Unrated, Low, Medium, High, Critical                     |
| **Subject**               | The subject of the fundraising campaign email.                                  | String                       | 100        | Any ASCII characters                                                       |
| **Submitted By**          | The rescue worker who found the survivor.                                       | String                       | 50         | Format: {First Name}, {Last Name}                                           |
| **Status**                | The status of a process or object.                                              | String                       | 20         | Varies by context (e.g., Pending, Confirmed, Canceled)                     |
| **Type**                  | The type of natural disaster.                                                   | String                       | 100        | Possible Options: Wildfire, Earthquake, Flood, Tsunami, Hurricane, Tornado, Landslide |
| **UID**                   | Unique identifier for all objects.                                              | String                       | 12         | System-generated sequential integer, beginning with the initials of the object type |

## 5.3 Reports
The system will generate automated Fundraising Campaign Performance Reports to provide insights into the effectiveness of campaigns. These reports will include: 
 - **Campaign Overview:** Displays key details such as the Campaign Name, Campaign UID, Created By, Start Date, Status, and Donation Link. 
 - **Fundraising Performance and Engagement:** Summarizes the total funds raised, the number of email recipients, and the social media platforms used for promotion. 
 - **Fundraising Campaign Email Template:** Showcases the AI-generated email template used for outreach. 
 - **AI Recommendations:** Provides actionable suggestions to improve future campaigns, such as optimizing email subject lines, increasing visibility on high-performing platforms, and enhancing donation landing pages.
<br>
Government administrators will have the capability to generate and analyze these reports for informed decision-making and campaign optimization. The layout for the performance reports can be seen below.

### Fundraising Campaign Performance Report Template
#### Campaign Overview
 - Campaign Name: {Fundraising_Campaign.Name} 
 - Campaign UID: {Fundraising_Campaign.UID} 
 - Created By: {Fundraising_Campaign.Created_By} 
 - Start Date: {Fundraising_Campaign.Start_Date} 
 - Status: {Fundraising_Campaign.Status}
 - Donation Link: {Fundraising_Campaign.Donation_Link}
#### Fundraising Performance and Engagement
 - Total Funds Raised: ${Fundraising_Campaign.Amount} 
 - Total Email Recipients: {Campaign_Email.Recipients.len} 
 - Social Media Platforms: {Fundraising_Campaign.Platforms}
#### Fundraising Campaign Email Template
{insert template of the email}
#### AI Recommendations for This Campaign
- Ex. Optimize email subject lines for better open rates. 
- Ex. Increase promotion on high-performing platforms. 
- Ex. Improve conversion rates by refining donation landing pages 
<br>

## 5.4 Data Lifecycle

### 5.4.1 Data Acquisition 

**DAT-1:** The system must support secure third-party integrations with government agencies, trusted services, and verified databases to retrieve data. 
 - Rationale: Integrating with authoritative sources ensures that data used for disaster response is accurate, up-to-date, and reliable. This reduces misinformation and enables access to critical records like available aid resources. 
 - **AT-DAT-1-1:** Verified by performing controlled data retrieval tests with government and third-party sources, confirming secure access and data accuracy.

**DAT-2:** The system must collect social media posts from verified and trusted sources for real-time updates of disasters. 
 - Rationale: Social media provides immediate on-the-ground updates from affected individuals and response teams. By filtering posts from verified sources, the system can enhance real-time disaster tracking, identify emerging threats, and prioritize rescue efforts while avoiding misinformation. 
 - **AT-DAT-2-1:** Verified by running test cases using pre-approved social media feeds to confirm that only verified and relevant disaster-related posted are collected. 

**DAT-3:** The system must collect and process satellite imagery to accurately assess disaster-affected areas and support resource allocation. 
 - Rationale: Satellite imagery provides an overhead view of affected areas, enabling responders to assess damage, identify inaccessible regions, and deploy resources effectively. 
 - **AT-DAT-3-1:** Verified by conducting tests to verify resolution, metadata accuracy, and alignment with disaster-affected regions.  

### 5.4.2 Data Integrity  

**DAT-4:** The system must adhere to Role-Based Access Control (RBAC) to ensure that only authorized personnel can modify, delete, or access sensitive data. 
 - Rationale: Restricting access based on roles minimizes the risk of unauthorized data tampering, leaks, or accidental modifications. It ensures that only relevant personnel can update or view critical data, maintaining security and compliance. 
 - **AT-DAT-4-1:** Verified by performing regular access control audits to validate role-based restrictions 

**DAT-5:** The system must encrypt all data both in transit and at rest to prevent unauthorized access or tampering. 
 - Rationale: Encryption ensures that even if data is intercepted during transmission or compromised at rest, it remains unreadable to unauthorized users. This protects sensitive survivor information, resource allocations, and operational details from cyber threats. 
 - **AT-DAT-5-1:** Verified by conducting security audits and compliance checks for encryption standards regularly. 

**DAT-6:** The system must log all data modifications, including timestamps and user credentials to maintain a record of changes. 
 - Rationale: A detailed audit trail helps prevent data manipulation, ensures compliance with legal standards, and supports investigation of security incidents. 
 - **AT-DAT-6-1:** Verified by reviewing audit trails for completeness and accuracy regularly.  

**DAT-7:** The system must automatically detect and validate data for duplicate entries, inconsistencies, or missing critical information. 
 - Rationale: Automated validation ensures data accuracy, reducing errors and improving efficiency in decision-making.
 - **AT-DAT-7-1:** Verified by testing the system’s responses to simulated incorrect, incomplete, or duplicate data. 

### 5.4.3 Data Retention 

**DAT-8:** The system must retain data related to missing persons and reunification efforts for up to 2 years. 
 - Rationale: Retaining reunification data for 2 years ensures continued access for follow-ups, legal processes, and post-disaster evaluations. 
 - **AT-DAT-8-1:** Verified by conducting data reviews and compliance checks. 

**DAT-9:** The system must retain real-time resource management data until 6 months after the disaster is resolved. 
 - Rationale: Retaining this data for 6 months allows AI to train on past resource management strategies without requiring unnecessary long-term storage. 
 - **AT-DAT-9-1:** Verified by conducting data reviews and compliance checks. 

**DAT-10:** The system must retain user logs for compliance, audit, and security purposes for a set period of 2 years. 
 - Rationale: Keeping logs for 2 years supports forensic investigations, security audits, and regulatory compliance. It ensures that past system activities can be reviewed if necessary. 
 - **AT-DAT-10-1:** Verified by conducting log reviews and compliance checks. 

**DAT-11:** The system must retain fundraising campaign data until one year after the campaign ends. 
 - Rationale: Ensures campaign records are available for review, transparency, and future planning while preventing unnecessary data retention. 
 - **AT-DAT-11-1:** Verified by conducting data reviews and compliance checks.

### 5.4.4 Data Disposal 

**DAT-12:** The system must automatically delete all data that surpasses its retention period. 
 - Rationale: Automatically enforcing retention policies prevents unnecessary data buildup, reducing storage costs and compliance risks related to holding sensitive information longer than necessary. 
 - **AT-DAT-12-1:** Verified by monitoring system logs for successful removal of expired data after its retention period. 

**DAT-13:** The system must erase sensitive data, personal information, using industry-standard secure deletion techniques to prevent recovery.  
 - Rationale: Secure deletion techniques prevent data from being recovered by unauthorized parties, ensuring compliance with privacy laws and protecting sensitive information from misuse. 
 - **AT-DAT-13-1:** Verified by performing recovery attempts on deleted sensitive data to confirm it has been securely erased and is irretrievable. 

### 5.4.5 Data Interoperability  

**DAT-14** The system must enforce standardized data formats to ensure consistency 	and accuracy in data exchange. 
- Rationale: Using structured formats such as JSON, ensures that data is consistently formatted, reducing errors and preventing misinterpretation when shared between systems. 
- **AT-DAT-14-1:** Verified by performing regular validations and checks, ensuring all exchanged data adheres to structural rules and maintains consistency across systems. 

**DAT-15** The system must maintain cross-platform compatibility to ensure seamless integration with external applications and services. 
- Rationale: Supporting compatibility across different operating systems, databases, and third-party APIs enables flexible and scalable integrations, which prevents data loss, format mismatches, and service disruptions. 
- **AT-DAT-15-1:** Verified by conducting cross-platform testing, API integration validation, and data transformation checks, ensuring the system can correctly interact with different environments without errors or compatibility issues. 
---
<br>
<br>

# 6.0 **External Interface Requirements**

## 6.1 User Interfaces

The user interfaces for the **AI-Assisted Disaster Relief System (Fortify)** are designed as a mobile application to provide an intuitive, responsive, and accessible experience for all user classes, including rescue workers, government administrators, and family members.

### Logical Characteristics of Each Interface

- **Dashboard**:  
  The home screen of the app will serve as a centralized hub for accessing real-time disaster updates, resource management tools, and fundraising campaigns. It will feature a clean, grid-based layout with widgets for quick access to critical information.

- **Survivor Registration Form**:  
  A streamlined form within the app for rescue workers to input survivor details, including name, age, gender, physical description, and location found. The form will include dropdowns, radio buttons, and text fields for efficient data entry.

- **Missing Person Report Form**:  
  A simple form within the app for family members to report missing persons, including name, age, gender, last seen location, and an image. The form will include tooltips and validation messages to guide users.

- **Resource Management Map**:  
  An interactive map within the app displaying disaster-affected areas, resource locations, and real-time updates. The map will support zoom, pan, and filtering options for better usability.

- **Fundraising Campaign Page**:  
  A dedicated page within the app for each fundraising campaign displaying campaign details. The page will include statistics about the fundraising campaign.

- **Notifications**:  
  Real-time alerts within the app for rescue workers and government administrators, including AI match notifications, resource information, and campaign updates. Notifications will appear as push notifications or in-app banners.

### GUI Standards and Product Family Style Guides

- **Consistency**:  
  Maintain a uniform design language across all app screens to ensure ease of use. This includes consistent use of colors, fonts, and button styles.

- **Accessibility**:  
  Ensure compliance with WCAG 2.1 Level AA standards to accommodate users with disabilities. This includes providing alt text for images, keyboard navigation, and screen reader support.

- **Responsiveness**:  
  Optimize the app for various mobile devices, including smartphones and tablets. The app will use responsive design techniques to ensure a seamless experience across devices.

- **User Feedback**:  
  Provide clear feedback for user actions, such as form submissions, button clicks, and error messages. This includes success messages, error messages, and loading indicators.

### Screen Layout Constraints

- **Header**:  
  The header will include the app logo, settings shortcut icon, and user profile options.

- **Footer**:  
  The footer will include links to help, privacy policy, and contact information.

- **Main Content Area**:  
  The main content area will display the primary interface components, such as forms, maps, and campaign pages.


### Standard Buttons and Functions

- **Back Button**:  
  A back button will allow users to return to the previous screen or step in a multi-step process.

- **Save/Submit Button**:  
  A save or submit button will be available on forms, allowing users to save their progress or submit the form.

### Error Message Display Standards

- **Error Messages**:  
  Error messages will be displayed in a consistent format, including a clear description of the error and suggested actions to resolve it.

- **Validation Messages**:  
  Validation messages will appear next to the relevant form fields, providing immediate feedback on data entry errors.

### Software Components Requiring a User Interface

- Survivor Registration Module  
- Missing Person Reporting Module  
- Resource Management Module  
- Fundraising Campaign Module  
- Notification System  

## 6.2 Hardware Interfaces

The mobile app will interface with various hardware components to support its functionality, particularly in disaster zones where connectivity and infrastructure may be limited.

### Processing

- **Memory Space**:  
  A minimum of **50 MB of free space** will be required to install the application. Additional space may be needed for cached data, such as maps and images.

### Resolution

- **Adaptable**:  
  The application must be able to adapt to different phone screen resolutions and orientations, including portrait and landscape modes. It will support resolutions ranging from **720p (HD)** to **1440p (QHD)**.

### Hardware Access

- **Internal Storage**:  
  The application will need access to the device’s internal storage to save and retrieve files, such as survivor images and resource maps. The app will support file types including **JPEG** and **PNG**.

- **Camera**:  
  The app will use the device’s camera to capture and upload images of survivors for AI-based facial recognition. The app will support **high-resolution images** to ensure accurate matching. The kin of survivors will also need a camera to upload images and submit the missing person form.

- **GPS**:  
  The app will use the device’s GPS to track the location of users and showcase nearby disaster-affected areas.

- **Internet Connection**:  
  The app will connect to the in-house infrastructure via the internet to synchronize data with the backend servers, receive real-time updates, and back up application data. It will support both **Wi-Fi** and **cellular data connections**.

### Supported Device Types

- **Smartphones**:  
  - **iOS**: iPhone 8 and later.  
  - **Android**: Devices running Android 8.0 and later.  
  - **Minimum Specifications**: 2GB RAM, 16GB storage.

- **Tablets**:  
  - **iOS**: iPad 5th generation and later.  
  - **Android**: Devices running Android 8.0 and later.  
  - **Minimum Specifications**: 4GB RAM, 32GB storage.

## 6.3 Software Interfaces

The mobile app will integrate with the in-house infrastructure and other software components to ensure seamless operation, data integrity, and user experience.

### Operating System

- **Operating Systems**:  
  - Android  
  - iOS  

- **Purpose**:  
  The mobile application is designed to run on these operating systems, utilizing their native features and capabilities for notifications, data storage, and security.

- **Services Used**:  
  - Local data encryption  
  - Background task execution  
  - Push notification services  

### Database System

- **Database**:  
  MySQL 8.0 (hosted on **10 database servers** with **128 vCPUs** and **1.5TB RAM** each).

- **Purpose**:  
  Stores and manages all application data, including survivor details, missing person reports, resource allocations, and fundraising campaign information.

- **Data Exchange**:  
  CRUD operations on survivor details, missing person reports, resource requests, and campaign data.

### AI Services

- **Service**:  
  Pre-trained AI models hosted on **40 AI/ML inference servers** with **128 vCPUs**, **1TB RAM**, and **8× A100 GPUs** each.

- **Purpose**:  
  Provides AI-driven facial recognition and creates fundraisers.

- **Data Exchange**:  
  Survivor images, disaster data, and creating fundraising campaigns.

## Mapping Services

- **Service**:  
  Open-source mapping libraries (e.g., OpenStreetMap) hosted on in-house servers.

- **Purpose**:  
  Displays disaster-affected areas and resource locations.

- **Data Exchange**:  
  Geographic coordinates, resource locations, and real-time updates.

## 6.4 Communication Interfaces

The mobile app will support various communication protocols and interfaces to ensure reliable data exchange between users, hardware devices, and the in-house infrastructure.

### Network Server Communication Protocols

- **Protocol**:  
  **HTTPS** for all communications between the mobile application and the in-house servers.

- **Purpose**:  
  Ensures the secure transmission of sensitive data between the mobile app and backend services.

- **Data Items**:  
  API requests and responses, including authentication tokens, user input data, server responses, and error messages.

### Electronic Forms

- **Purpose**:  
  Collects input from users within the app, such as survivor details, missing person reports, and resource requests.

- **Data Handling**:  
  Secure submission to the backend server with validation on both the client-side and server-side.

- **Data Items**:  
  Form fields and values, validation rules, and submission confirmations.


### Push Notifications

- **Purpose**:  
  Delivers real-time alerts to users, including AI match notifications, resource shortage warnings, and campaign updates.

- **Protocol**:  
  - **Android**: Firebase Cloud Messaging (FCM)  
  - **iOS**: Apple Push Notification Service (APNs)  

- **Data Items**:  
  Notification content and user preferences.
---

<br>
<br>

# 7.0 **Software Quality Attributes**

### 7.1 Family Reunification Non-Functional Requirements

#### Availability
**AVL-1:** The system shall be available 99.99% of the time during disaster response operations.
 - **Rationale:** The system is critical for real-time family reunification and rescue operations. High availability ensures that rescue workers and families can access the system without interruption during emergencies.
 - **AT-AVL-1-1:** Monitor system uptime using application performance monitoring tools to ensure downtime does not exceed 0.01% during disaster response operations.

**AVL-2:** The system shall be available 99.0% of the time outside of disaster response operations.
 - **Rationale:** While the system is less critical outside of emergencies, maintaining high availability ensures that users can access historical data, update profiles, and perform other non-urgent tasks.
 - **AT-AVL-2-1:** Review system logs to confirm that downtime does not exceed 1% outside of disaster response operations.

#### Reliability
**REL-1:** The system shall perform automated backups of all data every 12 hours to minimize data loss.
 - **Rationale:** Data loss could disrupt family reunification efforts and lead to inaccurate matching. Regular backups ensure data integrity and quick recovery in case of failure.
 - **AT-REL-1-1:** Verify that backups are performed every 12 hours and that the most recent backup can be restored successfully.

**REL-2:** The system shall implement an automated scalability mechanism that provisions additional server instances when the load reaches 80% of capacity or if the main server fails, ensuring continued performance and availability. The system shall scale up within 10 seconds of detecting high load or failure and deprovision instances when demand decreases to 50% capacity.
- **Rationale:** Ensuring system scalability is crucial for handling high-traffic scenarios and unexpected failures without performance degradation.
- **AT-REL-2-1:** Simulate high server load exceeding 80% and verify that an additional instance is provisioned within 10 seconds to manage the load. Simulate a server failure and confirm that the system scales up seamlessly without disrupting active sessions.

#### Scalability
**SCA-1:** The system shall support up to 10,000 concurrent users during peak disaster response operations.
 - **Rationale:** During large-scale disasters, the system must handle a high volume of users, including rescue workers, survivors, and family members.
 - **AT-SCA-1-1:** Conduct load testing to confirm that the system can handle 10,000 concurrent users without performance degradation.

**SCA-2:** The system shall be designed to accommodate future integration with additional AI models and data sources without significant architectural changes.
 - **Rationale:** As technology evolves, the system may need to integrate new AI models or data sources to improve matching accuracy and functionality.
 - **AT-SCA-2-1:** Review the system architecture to ensure it supports modular integration of new AI models and data sources.

#### Usability
**USA-1:** The system shall allow rescue workers to register a survivor within 5 minutes of accessing the system.
 - **Rationale:** Quick and efficient registration is critical during disasters to ensure timely matching and reunification.
 - **AT-USA-1-1:** Conduct usability testing with rescue workers to verify that survivor registration can be completed within 5 minutes.

**USA-2:** The system shall provide a user-friendly interface for family members to report missing persons, with all required fields accessible within 3 clicks.
 - **Rationale:** A simple and intuitive interface ensures that family members can quickly report missing persons, even under stress.
 - **AT-USA-2-1:** Test the missing person reporting feature to confirm that all required fields are accessible within 3 clicks.

**USA-3:** The system shall provide clear and concise notifications to rescue workers, with essential details visible at a glance.
 - **Rationale:** Rescue workers need to quickly assess potential matches and take action. Clear notifications improve response times.
 - **AT-USA-3-1:** Review notification design and content to ensure essential details are visible and easy to understand.

#### Performance
**PER-1:** The system shall process AI-based matching requests within 10 seconds under normal operational conditions.
 - **Rationale:** Fast matching is critical for timely reunification. A 10-second response time ensures that rescue workers can act quickly on potential matches.
 - **AT-PER-1-1:** Conduct performance testing to verify that matching requests are processed within 10 seconds.

**PER-2:** The system shall handle up to 1,000 simultaneous matching requests without degradation in performance.
 - **Rationale:** During large-scale disasters, the system must handle a high volume of matching requests without slowing down.
 - **AT-PER-2-1:** Perform load testing to confirm that the system can handle 1,000 simultaneous matching requests.

#### Security
**SEC-1:** The system shall encrypt all sensitive data, including survivor personal details, medical information, and facial images, using industry-standard encryption protocols (e.g., AES-256) both during transmission (via TLS/SSL) and while stored (at rest) on servers or databases.
 - **Rationale:** Sensitive data must be protected from unauthorized access to ensure privacy and compliance with data protection regulations.
 - **AT-SEC-1-1:** Verify that all sensitive data is encrypted using industry-standard encryption protocols.

**SEC-2:** The system shall implement role-based access control to ensure that only authorized users can access specific features and data.
 - **Rationale:** Role-based access control prevents unauthorized users from accessing sensitive information or performing critical actions.
 - **AT-SEC-2-1:** Test access controls to confirm that users can only access features and data relevant to their roles.

**SEC-3:** The system shall log all access attempts and changes to survivor data for audit purposes.
 - **Rationale:** Logging access attempts and changes ensures accountability and helps detect unauthorized access or data tampering.
 - **AT-SEC-3-1:** Review system logs to confirm that all access attempts and data changes are recorded.
---
### 7.2 Real-time Resource Management Non-Functional Requirements

#### Availability
**AVL-3:** The system shall be available 99.99% of the time during disaster response operations.
- **Rationale:** The system is essential for real-time resource allocation, ensuring continuous access for rescue workers and administrators during emergencies.
- **AT-AVL-3-1:** Monitor system uptime using application performance monitoring tools to ensure downtime does not exceed 0.01% during disaster response operations.

**AVL-4:** The system shall be available 99.0% of the time outside of disaster response operations.
- **Rationale:** Maintaining high availability ensures that users can access historical data, update system configurations, and prepare for future emergencies.
- **AT-AVL-4-1:** Review system logs to confirm that downtime does not exceed 1% outside of disaster response operations.

#### Reliability
**REL-3** The system shall ensure 99.95% reliability for real-time data integration from satellite imagery and social media sources.
- **Rationale:** Reliable data integration is critical for accurate decision-making during disaster response.
- **AT-REL-3-1:** Implement redundancy measures for data sources and perform periodic reliability testing.

**REL-4** The system shall recover from failures within 5 seconds during disaster response operations.
- **Rationale:** Quick recovery minimizes disruptions and ensures continuous access to critical data.
- **AT-REL-4-1:** Conduct failover and disaster recovery tests to verify compliance with recovery time objectives.

#### Scalability
**SCA-3** The system shall support a minimum of 10,000 concurrent users during peak disaster response operations.
- **Rationale:** High scalability ensures that rescue workers, administrators, and other stakeholders can access the system simultaneously.
- **AT-SCA-3-1:** Perform load testing to validate system performance under peak load conditions.

**SCA-4** The system shall dynamically allocate additional computing resources when demand exceeds 80% of server capacity.
- **Rationale:** Auto-scaling prevents system slowdowns and failures under high traffic.
- **AT-SCA-4-1:** Implement cloud-based auto-scaling mechanisms and monitor resource utilization.

#### Usability
**USA-4** The system shall have an intuitive user interface with an average task completion time of under 30 seconds for core functions.
- **Rationale:** A user-friendly interface ensures that rescue workers and administrators can operate efficiently under stress.
- **AT-USA-4-1:** Conduct usability testing with rescue personnel to measure task completion times.

**USA-5** The system shall be accessible on mobile platforms with at least WCAG 2.1 Level AA compliance.
- **Rationale:** Ensuring accessibility allows all users, including those with disabilities, to effectively use the system.
- **AT-USA-5-1:** Perform accessibility testing against WCAG 2.1 Level AA guidelines.

#### Performance
**PER-3** The system shall provide real-time updates on resource availability with a maximum latency of 2 seconds.
- **Rationale:** Low-latency data updates are crucial for effective decision-making in dynamic disaster scenarios.
- **AT-PER-3-1:** Conduct performance testing to verify response times under varying loads.

**PER-4** The system shall process and visualize satellite imagery data within 10 seconds of retrieval.
- **Rationale:** Fast processing ensures that rescue teams receive timely and accurate visual assessments of affected areas.
- **AT-PER-4-1:** Optimize image processing algorithms and evaluate performance in real-world scenarios.

#### Security
**SEC-4** The system shall enforce role-based access control (RBAC) to restrict unauthorized access to resource management data.
- **Rationale:** Role-based security ensures that only authorized personnel can modify resource allocations.
- **AT-SEC-4-1:** Perform security audits to verify correct implementation of RBAC.

**SEC-5** The system shall encrypt all data transmissions using TLS 1.3 or higher.
- **Rationale:** Secure communication prevents unauthorized interception of sensitive disaster response data.
- **AT-SEC-5-1:** Use penetration testing to confirm encryption effectiveness.

**SEC-6** The system shall log all access and modification actions, retaining logs for at least 12 months.
- **Rationale:** Logging ensures accountability and enables forensic analysis in case of security incidents.
- **AT-SEC-6-1:** Implement log management and auditing mechanisms to ensure compliance with retention policies.
---
### 7.3 Automated Fundraising Non-Functional Requirements

#### Availability
**AVL-5:** The system shall be available 99.99% of the time during active fundraising campaigns.
 - **Rationale:** High availability ensures that donors can contribute to campaigns without interruption, maximizing fundraising success.
 - **AT-AVL-5-1:** Monitor system uptime using application performance monitoring tools to ensure downtime does not exceed 0.01% during active campaigns.

**AVL-6:** The system shall be available 99.0% of the time outside of active fundraising campaigns.
 - **Rationale:** While the system is less critical outside of active campaigns, maintaining high availability ensures that users can access historical data and reports.
 - **AT-AVL-6-1:** Review system logs to confirm that downtime does not exceed 1% outside of active campaigns.

#### Reliability
**REL-5:** The system shall perform automated backups of all fundraising data every 6 hours to minimize data loss.
 - **Rationale:** Data loss could disrupt fundraising efforts and lead to inaccurate reporting. Regular backups ensure data integrity and quick recovery in case of failure.
 - **AT-REL-5-1:** Verify that backups are performed every 6 hours and that the most recent backup can be restored successfully.

**REL-6:** The system shall implement an automated failover mechanism that detects server failures and immediately redirects traffic to a backup server, ensuring continuous operation with minimal disruption. The failover process shall include real-time monitoring, automatic detection, and seamless switching to the standby server without requiring manual intervention during active campaigns.
 - **Rationale:** Continuous operation is critical during active campaigns to ensure donations are not lost. A failover mechanism ensures that the system remains operational even if one server fails.
 - **AT-REL-6-1:** Simulate a server failure and verify that the system switches to a backup server without significant downtime.

#### Scalability

**SCA-5:** The system shall be designed with a modular architecture to enable the seamless integration of new AI models and data sources through standardized APIs, without disrupting core functionality. It must support plug-and-play integration, scalability, and backward compatibility to ensure easy expansion with minimal impact on performance.
 - **Rationale:** As technology evolves, the system may need to integrate new payment gateways or social media platforms to improve fundraising reach and functionality.
 - **AT-SCA-5-1:** Review the system architecture to ensure it supports modular integration of new payment gateways and social media platforms.

#### Usability
**USA-6:** The system shall allow donors to complete a donation within 3 minutes of accessing the campaign page.
 - **Rationale:** Quick and efficient donation processes increase the likelihood of contributions, especially during urgent disaster response scenarios.
 - **AT-USA-6-1:** Conduct usability testing with donors to verify that donations can be completed within 3 minutes.

**USA-7:** The system shall provide a user-friendly interface for government administrators to review and approve AI-generated campaigns, with all required fields accessible within 5 clicks.
 - **Rationale:** A simple and intuitive interface ensures that government administrators can quickly review and approve campaigns, even under time constraints.
 - **AT-USA-7-1:** Test the campaign approval feature to confirm that all required fields are accessible within 5 clicks.

**USA-8:** The system shall provide clear and concise campaign updates with essential details visible at a glance.
 - **Rationale:** Government Admin need to quickly assess campaign progress and impact. Clear updates improve engagement.
 - **AT-USA-8-1:** Review campaign update design and content to ensure essential details are visible and easy to understand.

#### Performance

**PER-5:** The system shall handle up to 10,000 simultaneous donation requests without degradation in performance.
 - **Rationale:** During large-scale disasters, the system must handle a high volume of donation requests without slowing down.
 - **AT-PER-5-1:** Perform load testing to confirm that the system can handle 10,000 simultaneous donation requests.

#### Security
**SEC-7:** The system shall ensure that all donor payment information is processed through a third-party payment service that complies with industry-standard security protocols (e.g., PCI-DSS, AES-256 encryption). 
 - **Rationale:** Donor payment information must be protected from unauthorized access to ensure privacy and compliance with data protection regulations.
 - **AT-SEC-7-1:** Verify that donor payment information is handled by a PCI-DSS-compliant third-party service by completing a Security Threat and Risk Assessment (STRA).

**SEC-8:** The system shall implement role-based access control to ensure that only authorized users can access fundraising campaign data and reports.
 - **Rationale:** Role-based access control prevents unauthorized users from accessing sensitive information or performing critical actions.
 - **AT-SEC-8-1:** Test access controls to confirm that users can only access fundraising campaign data and reports relevant to their roles.

**SEC-9:** The system shall log all access attempts and changes to fundraising campaign data for audit purposes.
 - **Rationale:** Logging access attempts and changes ensures accountability and helps detect unauthorized access or data tampering.
 - **AT-SEC-9-1:** Review system logs to confirm that all access attempts and data changes are recorded.
---
# 8. **Analysis Models**

## 8.1 Level 0 Data Flow Diagram
<div align="center">
  <img src="rd-diagrams/dfd-level-0.png" alt="dfd-zero-diagram">
</div>
<div align="center">
Level 0 Data Flow Diagram
</div>


### Description:
The **Level 0 DFD** represents the high-level view of the **AI-Assisted Disaster Relief System (Fortify)** and its interactions with external entities. It serves as a context diagram, showing how data flows between the system and its stakeholders without detailing internal processes.

#### **Entities and Data Flows:**
1. **Family Members → Fortify System**  
   - **Input:** Missing Person Information  
   - **Output:** Confirmation of matched survivors or reunification status  

2. **Survivor → Fortify System**  
   - **Input:** Consent status, personal details for reunification  
   - **Output:** Confirmation of registration and status updates  

3. **Rescue Workers → Fortify System**  
   - **Input:** Survivor form filled, resource requests  
   - **Output:** AI match notifications, duplicate entry alerts, disaster information  

4. **Government Agencies → Fortify System**  
   - **Input:** Disaster information, critical severity alerts, campaign approvals  
   - **Output:** Resource updates, campaign progress reports  

#### **Key Insights:**
- The **Fortify System** acts as a central hub, receiving inputs from different entities and distributing relevant information back to them.
- **AI-driven matching and automation** ensure efficient handling of survivor data, resource allocation, and fundraising.

---
## 8.2 Level 1 Data Flow Diagram
<div align="center">
  <img src="rd-diagrams/dfd-level-1.png" alt="dfd-one-diagram">
</div>
<div align="center">
Level 1 Data Flow Diagram
</div>


### Description:
The **Level 1 DFD** breaks down the **Fortify System** into **three core processes**, showing internal data flows and interactions with relevant entities.

#### **Main Processes and Data Flows:**
1. **Family Reunification**  
   - **Inputs:** Survivor registration, consent status, missing person reports  
   - **Processes:**  
     - AI-driven survivor matching  
     - Notification to family members and rescue workers  
     - Status confirmation  
   - **Outputs:**  
     - Reunification confirmation to family members  
     - AI match notifications to rescue workers  

2. **Resource Management**  
   - **Inputs:** Resource requests from rescue workers, disaster severity information from government agencies  
   - **Processes:**  
     - Track and allocate resources  
     - Update disaster maps  
     - Monitor severity for emergency response  
   - **Outputs:**  
     - Resource updates to rescue workers  
     - Disaster severity notifications to government agencies  

3. **Automated Fundraising**  
   - **Inputs:** Campaign approvals from government agencies  
   - **Processes:**  
     - AI-generated campaign creation  
     - Payment processing  
     - Donation tracking and transparency  
   - **Outputs:**  
     - Campaign details
     - Campaign progress reports to government agencies  

#### **Key Insights:**
- The **Family Reunification module** ensures **AI-driven survivor matching** with real-time notifications.
- The **Resource Management module** enables **real-time tracking of resources and disaster data** for effective allocation.
- The **Automated Fundraising module** facilitates **AI-powered campaign creation and transparent fund management**.

---
## 8.3 Level 2 Data Flow Diagrams

<img src="rd-diagrams/DFD2-Full.png" alt="dfd-full-diagram">

The Level 2 DFD is divided into three sections based on the major features of the **AI-Assisted Disaster Relief System (Fortify)**. This division makes it easier to understand the flow of data and interactions within the system.

### 8.3.1 Family Reunification - Level 2 Data Flow Diagram

<div align="center">
  <img src="rd-diagrams/dfd-level-2-fr.png" alt="dfd-one-diagram">
</div>
<div align="center">
Level 2 Data Flow Diagram - Family Reunification
</div>

### Description:
The Family Reunification process focuses on identifying and reuniting survivors with their families using AI-powered matching. It involves survivor registration, AI-based matching, consent management, and notifications.

#### **Sub-Processes:**
1. **Process Survivor Forms**:
   - Rescue Workers submit survivor forms, which are stored in the **Survivor DB**.
   - Data includes biometric information, personal details, and consent status.

2. **AI Matching**:
   - The system uses AI algorithms to match survivors with missing person reports from Family Members.
   - Matches are stored in the **Survivor DB**.
   - Low-confidence matches are flagged for manual review.

3. **Handle Missing Person Reports**:
   - Family Members submit missing person information, which is stored in the **Survivor DB**.
   - This data is used by the AI Matching sub-process.

4. **Manage Consent**:
   - Survivors provide or withdraw consent for data usage.
   - Consent status is updated in the **Survivor DB**.

5. **Generate Notifications**:
   - Notifications are sent to Rescue Workers for AI match results, low-confidence matches, and duplicate entries.
   - Confirmations are sent to Family Members and Survivors regarding reunification status and consent updates.

#### **Data Stores:**
- **Survivor DB**: Stores survivor profiles, biometric data, consent status, and match results.

#### **External Entities:**
- **Rescue Workers**: Submit survivor forms and receive notifications.
- **Family Members**: Submit missing person reports and receive reunification confirmations.
- **Survivors**: Provide consent and receive confirmation updates.

---
### 8.3.2 Real-time Resource Management - Level 2 Data Flow Diagram
<div align="center">
  <img src="rd-diagrams/dfd-level-2-rm.png" alt="dfd-one-diagram">
</div>
<div align="center">
Level 2 Data Flow Diagram - Resource Management
</div>

### Description:
The Resource Management process ensures real-time tracking and allocation of resources (e.g., food, water, medical supplies) during disasters. It also monitors disaster severity and updates disaster maps.

#### **Sub-Processes:**
1. **Track Resources**:
   - Resources are tracked in the **Resource Inventory**.
   - Updates include availability, location, and usage.

2. **Process Requests**:
   - Rescue Workers and Government Agencies submit resource requests.
   - The system allocates resources based on availability and priority.

3. **Monitor Disasters**:
   - Disaster severity and impact are logged in the **Disaster Logs**.
   - Real-time data is used to update disaster maps.

4. **Generate Alerts**:
   - Critical severity alerts are sent to Government Agencies.
   - Resource shortage warnings are sent to Rescue Workers.

#### **Data Stores:**
- **Resource Inventory**: Tracks available resources and their allocation.
- **Disaster Logs**: Stores disaster severity and impact data.

#### **External Entities:**
- **Rescue Workers**: Submit resource requests and receive shortage warnings.
- **Government Agencies**: Request resource updates and receive disaster maps and critical alerts.

---
### 8.3.3 Automated Fundraising - Level 2 Data Flow Diagram
<div align="center">
  <img src="rd-diagrams/dfd-level-2-af.png" alt="dfd-one-diagram">
</div>
<div align="center">
Level 2 Data Flow Diagram - Automated Fundraising
</div>

### Description:
The Automated Fundraising process manages donation campaigns, processes donations, and distributes funds to support disaster relief efforts. It also provides updates to  government agencies.

#### **Sub-Processes:**
1. **Create Campaign**:
   - Fundraising campaigns are created based on disaster needs.
   - Campaign details are stored in the **Campaign DB**.

2. **Distribute Funds**:
   - Funds are allocated to Government Agencies based on campaign goals.
   - Utilization reports are generated and shared.

3. **Generate Updates**:
   - Campaign progress updates are sent to Government Agencies.

#### **Data Stores:**
- **Campaign DB**: Stores campaign details, goals, and metadata.
- **Donation Ledger**: Records donation transactions and payment information.

#### **External Entities:**
- **Government Agencies**: Receive campaign progress updates and fund utilization reports.
---
<div align="center">
  <img src="rd-diagrams/dfd-level-2-key.png" alt="dfd-one-diagram">
</div>
<div align="center">
Level 2 Data Flow Diagram - Key
</div>

---

## 8.4 Sequence Diagram - Report Survivor | Family Reunification

<div align="center">
  <img src="rd-diagrams/sequence-diagram-report-survivor.png" alt="dfd-one-diagram">
</div>
<div align="center">
Sequence Diagram - Report Survivor
</div>

### Description:

This sequence diagram illustrates the process of a **Rescue Worker** reporting a **survivor** in the **Family Reunification System**. It captures the interactions between different system components, including the **Disaster Info Panel, Report Survivor Form, Survivor Reports Page, and Survivor Data** storage.

### **Process Overview**

#### **1. Initiation**
- The **Rescue Worker** clicks **"Report Survivor"** in the **Disaster Info Panel**.
- This action opens the **Report Survivor Form**.

#### **2. Data Entry**
- The **Rescue Worker** fills out the **survivor's personal details**.
- An **photo of the survivor** is added.
- The **"Submit New Survivor"** button is clicked to proceed.

#### **3. Data Processing**
- The system processes the submission and pushes the survivor's details to the **database model**.

#### **4. Alternative Scenarios**
- **Failure to Save:**
  - If the **survivor information is invalid**, an error message is displayed on the **Report Survivor Form**.
- **Successfully Saved:**
  - If the survivor is **successfully saved**, the system confirms the addition.
  - The **Rescue Worker** is redirected to the **Survivor Reports Page**.

#### **5. Data Storage**
- The validated survivor data is stored in the **Survivor Data** database for further reference.

This sequence diagram ensures that the **Rescue Worker** can efficiently report a survivor while handling errors appropriately, supporting the goal of **family reunification** in disaster scenarios.

---
# 9.0 **Appendix**   
