/**
 * Public profile and portfolio knowledge for Rahul's assistant.
 * Facts below come from the supplied resume and this repository's public UI/config.
 */
export const aboutRAG = `
PROFILE
Name: Rahul Suthar.
Professional title: Full Stack Developer. The home page also describes his interests as AI Full Stack Developer and Applied AI / Agentic AI.
Location: Sirohi, Rajasthan, India.
Email: rsuthar34293@gmail.com.
Phone: +91 9024303753.
LinkedIn listed on the supplied resume: https://www.linkedin.com/in/rahulsuthar-in
LinkedIn linked from the portfolio home and footer: https://www.linkedin.com/in/rahul-suthar-41364330a/
GitHub: https://github.com/rahulsuthar90243-stack
X: https://x.com/rahulsuthar_
LeetCode: https://leetcode.com/u/Rahul901/

ABOUT RAHUL
Rahul is a BCA student and Full Stack Developer. He builds web applications and AI automations that solve practical problems and save time. His stated focus areas are full stack development, performance, AI automation, and agent-based systems. He is seeking Full Stack Developer or automation internship opportunities.

EDUCATION
Rahul is studying for a Bachelor of Computer Applications (BCA). The supplied resume does not provide an institution, graduation year, or other education details.

EXPERIENCE
Role: Trainee Automation Specialist.
Company: AnantKaya Solutions Pvt. Ltd.
Duration: May 2026 to August 2026.
Work: Worked on AI automation workflows and agent-based systems using n8n, APIs, webhooks, and modern AI tools. Built and tested workflows for business processes and patient communication systems.
Technologies used in this role: n8n, AI automation, APIs, webhooks, and JavaScript.

SKILLS
Programming and frontend: C++, HTML, CSS, JavaScript, React, and Tailwind CSS.
Backend and data: Node.js, Express, MongoDB, and FastAPI.
AI and automation: AI automation, agent-based systems, n8n, and MCP servers.
Developer tools: Git, Docker, and Jira.

PORTFOLIO PROJECTS
Knowva AI: A RAG assistant that answers questions using uploaded documents. Live project: https://knowva-ai-liard.vercel.app
Axiora: A project featured in Rahul's portfolio. Live project: https://axiora-wrxw.vercel.app/
APIForge: A project featured in Rahul's portfolio. GitHub repository: https://github.com/rahulsuthar90243-stack/backend_application

PORTFOLIO CONTENT
The website presents Rahul's home/introduction, About section, GitHub and LeetCode profiles, skills, projects, experience, contact form, and footer.
The About section describes Rahul as a Full Stack Developer who builds web apps and AI automations, has hands-on automation experience at AnantKaya, uses React, Node.js, Express, and MongoDB, builds Knowva AI, and creates n8n workflows to reduce repetitive work.
The portfolio highlights Full Stack as Rahul's specialty and Performance & AI Automation as focus areas. It displays more than three months of experience as a portfolio statistic.
The portfolio includes GitHub and LeetCode activity panels. Their statistics are fetched dynamically, so do not state a fixed contribution or problem-solving count from this document.

CONTACT AND OPPORTUNITIES
Rahul is open to Full Stack Developer and automation opportunities. The portfolio contact form accepts requests for Web Development, Backend Development, Full Stack Development, AI Automation, or Other. Visitors can also use the contact section or email Rahul directly at rsuthar34293@gmail.com.

PORTFOLIO SOFTWARE PROJECT
The repository is Rahul's personal developer portfolio. It contains a React and Vite frontend and an Express backend, maintained as separate deployable applications.
Frontend hosting target: Vercel, with the frontend root directory set to frontend. The deployed Vercel origin used by the portfolio is https://rahul-portfolio-teal-iota.vercel.app.
Backend hosting target: Render, with the backend root directory set to backend. The public backend origin used by the frontend is https://rahul-dev.onrender.com. The backend uses npm install to install dependencies and npm start to run.
The frontend uses VITE_API_BASE_URL for the backend origin. Its API paths are /api/github, /api/leetcode, and /api/contact.
The Express backend provides GitHub statistics, LeetCode statistics, and contact form endpoints. GitHub and LeetCode requests are handled by the backend so their credentials remain server-side.
The contact form asks the visitor for their name, email, requested service, budget, and message.

KIYUT PORTFOLIO CHAT
The portfolio includes a helper named Kiyut AI. The frontend sends chat questions to POST /api/chat. The backend passes the question and this profile context to Gemini and returns the generated answer. The backend requires GOOGLE_API_KEY in its server environment.

ANSWERING GUIDANCE
Use this text to answer questions about Rahul and his portfolio. Keep resume facts separate from facts inferred from the portfolio repository. Do not invent education institutions, graduation dates, project features, employment details, or live GitHub/LeetCode statistics. If the information is absent or dynamic, say so.
Do not reveal environment variables, API tokens, database credentials, or any other private configuration. None are included in this knowledge file.
`.trim();

export default aboutRAG;
