import { getMyStatus } from "../data";

/**
 * Intelligent client-side fallback engine for Rom when Claude/Gemini API is offline or out of credits.
 * This guarantees Rom always provides instant, accurate answers about Ron's career.
 */
export function getRomFallbackReply(userQuery: string): string {
  const query = userQuery.toLowerCase().trim();

  // Lead to Cash Portal (Power Mac Center) — before ESS-PORTAL, which matches "portal"
  if (
    query.includes("l2c") ||
    query.includes("lead to cash") ||
    query.includes("lead-to-cash") ||
    query.includes("waiver") ||
    query.includes("lead management") ||
    query.includes("the loop")
  ) {
    return (
      `**Lead to Cash Portal (L2C Portal)** is an internal platform for Power Mac Center and The Loop:\n\n` +
      `• **Purpose**: Digitizes customer waivers and centralizes lead management, so customers can be tracked from first contact through to a completed sale.\n` +
      `• **Ron's Role**: Design, development, testing, deployment, and maintenance.\n\n` +
      `For deeper technical details, reach out to Ron at [marquez.ronrons@gmail.com](mailto:marquez.ronrons@gmail.com).`
    );
  }

  // Kinsena — before WMedLaw DTR ("payroll system") and SPOTT ("dtr")
  if (query.includes("kinsena")) {
    return (
      `**Kinsena** is Ron's payroll and timekeeping SaaS for Philippine companies:\n\n` +
      `• **Purpose**: Takes biometric time logs through daily time records, semi-monthly payroll, 13th month, last pay, and payslips in one system.\n` +
      `• **Government Reports**: BIR 1601-C, BIR Form 2316, Alphalist, SSS, PhilHealth, and Pag-IBIG.\n` +
      `• **Security**: TOTP 2FA, AES-256-GCM encrypted payloads with ECDH, role-based access, and an audit log.\n` +
      `• **Tech Stack**: Next.js, hosted on Render behind Cloudflare.\n` +
      `• **Live**: [kinsena-ph.com](https://kinsena-ph.com)\n\n` +
      `For a demo or deeper technical details, reach out to Ron at [marquez.ronrons@gmail.com](mailto:marquez.ronrons@gmail.com).`
    );
  }

  // WMedLaw DTR & Payroll — before SPOTT, which matches "dtr"
  if (
    query.includes("payroll system") ||
    query.includes("timekeeping-dtr") ||
    (query.includes("wmed") && (query.includes("dtr") || query.includes("payroll") || query.includes("timekeeping")))
  ) {
    return (
      `**WMedLaw DTR** is a Daily Time Record (DTR) and payroll system built for WMedLaw:\n\n` +
      `• **Purpose**: Digitizes employee timekeeping, consolidates attendance records, and supports payroll processing.\n` +
      `• **Tech Stack**: Next.js, Supabase, Vercel.\n\n` +
      `For deeper technical details, reach out to Ron at [marquez.ronrons@gmail.com](mailto:marquez.ronrons@gmail.com).`
    );
  }

  // Side & IoT projects
  if (query.includes("juala") || query.includes("bird")) {
    return (
      `**Juala De Amor** is an IoT-enabled smart cage system for pet bird owners, designed to ensure optimal care, safety, and comfort for their birds.\n\n` +
      `• **Tech Stack**: Android, Arduino, Firebase.`
    );
  }

  if (query.includes("recsys") || query.includes("drying") || query.includes("clothes")) {
    return (
      `**ReCSys** is an automated IoT smart drying system that lets users dry clothes outdoors while protecting them from sudden rain or intense sunlight.\n\n` +
      `• **Tech Stack**: Android, Arduino, Firebase.`
    );
  }

  if (query.includes("quickcharge") || query.includes("quick charge") || query.includes("charging")) {
    return (
      `**QuickCharge-Fi** is a budget-friendly charging and Wi-Fi station for students in shared spaces such as libraries, dormitories, and study halls, built for high traffic at minimal cost.\n\n` +
      `• **Tech Stack**: Android, Arduino, PHP, MySQL.`
    );
  }

  if (query.includes("iot") || query.includes("side project") || query.includes("arduino")) {
    return (
      `Ron's **Side & IoT projects** include:\n\n` +
      `1. **Juala De Amor**: IoT smart bird cage system (Android, Arduino, Firebase).\n` +
      `2. **ReCSys**: Automated smart clothes-drying system (Android, Arduino, Firebase).\n` +
      `3. **QuickCharge-Fi**: Student charging & Wi-Fi station (Android, Arduino, PHP, MySQL).`
    );
  }

  // SWFS (Sterling Workforce System)
  if (
    query.includes("swfs") ||
    query.includes("sterling workforce") ||
    query.includes("workforce system")
  ) {
    return (
      `**SWFS (Sterling Workforce System)** is an enterprise HRIS and payroll solution built to replace legacy systems at Sterling Paper Group of Companies:\n\n` +
      `• **Purpose**: Improves efficiency, accuracy, and user experience in managing employee data, timekeeping, and payroll processing.\n` +
      `• **Ron's Key Contributions**:\n` +
      `  - Led the implementation of major system modules including **BIR Tax Computation**, **Alphalist Generation**, **Employee Clearance Processing**, and **Last Pay Computation**.\n` +
      `  - Restructured data models and business process flows to significantly enhance database performance and system response time.\n` +
      `  - Led the migration of legacy data from the old payroll system to the new database structure, ensuring 100% data integrity.\n` +
      `• **Tech Stack**: Vue.js, PHP (CodeIgniter), MariaDB.`
    );
  }

  // SPOTT (Sterling Paper Online Time Tracker)
  if (
    query.includes("spott") ||
    query.includes("time tracker") ||
    query.includes("online time") ||
    query.includes("dtr")
  ) {
    return (
      `**SPOTT (Sterling Paper Online Time Tracker)** is a mobile and web application developed for Sterling Paper Group of Companies:\n\n` +
      `• **Purpose**: Enables employees to track working hours accurately, serving as a digital Daily Time Record (DTR) and streamlining attendance logging.\n` +
      `• **Ron's Key Contributions**:\n` +
      `  - Served as **Lead Developer** overseeing development and architecture.\n` +
      `  - Built robust RESTful APIs dedicated to handling user profiles and attendance logs (attlogs).\n` +
      `  - Collaborated directly with the HR team to transition from manual paper timekeeping to a fully digitalized workflow.\n` +
      `• **Tech Stack**: Ionic, Vue.js, CodeIgniter, MariaDB.`
    );
  }

  // ESS-PORTAL (Employee Self-Service Portal)
  if (
    query.includes("ess") ||
    query.includes("self-service") ||
    query.includes("self service") ||
    query.includes("portal")
  ) {
    return (
      `**ESS-PORTAL (Employee Self-Service Portal)** is a centralized platform built for employee timekeeping and HR request filing:\n\n` +
      `• **Purpose**: Provides employees with a self-service hub to view attendance, file requests, and manage leave credits.\n` +
      `• **Ron's Key Contributions**: Implemented the process integration for employee Daily Time Record (DTR) logs in connection with the SPOTT application, automatically converting raw attendance logs into formatted DTR records for HR compliance and payroll.\n` +
      `• **Tech Stack**: Vue.js, CodeIgniter, MySQL.`
    );
  }

  // OBS (Onboarding System)
  if (
    query.includes("obs") ||
    query.includes("onboarding") ||
    query.includes("recruitment")
  ) {
    return (
      `**OBS (Onboarding System)** is an internal HR platform that manages the end-to-end recruitment and employee onboarding workflow:\n\n` +
      `• **Purpose**: Facilitates every stage of hiring—from job postings and applicant screening through to new hire onboarding.\n` +
      `• **Ron's Key Contributions**: Restructured data models to align with organizational hierarchy and integrated the system with the core HRIS platform.\n` +
      `• **Tech Stack**: Vue.js, CodeIgniter, MySQL.`
    );
  }

  // PMCIE LMS (Learning Management System)
  if (
    query.includes("pmcie") ||
    query.includes("lms") ||
    query.includes("learning management")
  ) {
    return (
      `**PMCIE LMS (Learning Management System)** is an enterprise learning management platform built for the PMC Institute for Excellence:\n\n` +
      `• **Purpose**: Centralizes course delivery, batch scheduling, trainee progress tracking, and training analytics across specialized organizational training programs.\n` +
      `• **Ron's Key Contributions**:\n` +
      `  - Architected and engineered the end-to-end LMS platform with role-based access control.\n` +
      `  - Built an interactive Training Analytics Overview dashboard with dynamic filtering for batch counts, training hours, and feedback scores.\n` +
      `  - Implemented batch management for tracks like Apple Ecosystem Mastery, Customer Experience, and Technical Training.\n` +
      `  - Developed calendar scheduling and automated email notification tools for sessions.\n` +
      `• **Tech Stack**: Vue.js, Laravel, MariaDB, REST API.`
    );
  }

  // MobileCare Queuing (Queuing System)
  if (
    query.includes("mobilecare") ||
    query.includes("queuing") ||
    query.includes("queue") ||
    query.includes("aasp")
  ) {
    return (
      `**MobileCare Queuing** is a real-time queue management system developed for MobileCare (Apple Authorized Service Provider):\n\n` +
      `• **Purpose**: Automates customer walk-in check-in, ticket dispensing, service desk dispatching, and waiting area displays.\n` +
      `• **Ron's Key Contributions**:\n` +
      `  - Engineered the full-stack queuing platform and self-service tablet/kiosk interface with Courtesy Lane support.\n` +
      `  - Integrated WebSockets and asynchronous queue workers for zero-latency live ticket calling and status updates.\n` +
      `  - Built the technician & admin management console for ticket handling and wait time monitoring.\n` +
      `  - Optimized database schemas for tracking customer throughput and peak hour metrics.\n` +
      `• **Tech Stack**: Web Kiosk, WebSockets, Redis, Hexnode (kiosk device management).`
    );
  }

  // Basecamp TMS / Training Monitoring System
  if (
    query.includes("tms") ||
    query.includes("basecamp") ||
    query.includes("training")
  ) {
    return (
      `**Basecamp TMS (Training Monitoring System)** is an enterprise internal platform designed to streamline training scheduling, tracking, and reporting:\n\n` +
      `• **Purpose**: Automates training operations across teams with role-based access for Trainers, Supervisors, Managers, and Directors.\n` +
      `• **Key Features Developed by Ron**:\n` +
      `  - Built role-based access control governing 6 distinct roles.\n` +
      `  - Developed a Calendar View module with meeting and leave entry support.\n` +
      `  - Engineered custom **OTRS integration** to convert customer/client training requests into official records.\n` +
      `  - Built a reporting & analytics engine with PDF/Excel/CSV exports and Google Drive submission.\n` +
      `• **Tech Stack**: Vue.js, Laravel, MariaDB, OTRS Integration, Tailwind CSS.`
    );
  }

  // Asia CEO Forum
  if (
    query.includes("asia ceo") ||
    query.includes("ceo forum") ||
    query.includes("volenday")
  ) {
    return (
      `**Asia CEO Forum** is the website for the premier business event series and annual CEO Awards in the Philippines:\n\n` +
      `• **Ron's Contributions**: Participated in the full migration and revamp to the Next.js framework, improving SEO, load performance, and modern UI responsiveness.\n` +
      `• **Tech Stack**: Next.js, NoSQL.`
    );
  }

  // WMedLaw
  if (
    query.includes("wmedlaw") ||
    query.includes("wmed") ||
    query.includes("law firm")
  ) {
    return (
      `**WMedLaw** is the digital web platform and client management portal for a Texas-based legal firm:\n\n` +
      `• **Purpose**: Serves as the central digital face for the law firm with high availability, SEO optimization, and streamlined client intake.\n` +
      `• **Ron's Key Contributions**:\n` +
      `  - Engineered responsive layouts, legal service directories, and client intake workflows.\n` +
      `  - Implemented database caching optimizations and security hardening.\n` +
      `  - Executed technical SEO strategies to increase organic search discovery.\n` +
      `• **Tech Stack**: WordPress, PHP, JavaScript, SEO, UI/UX.`
    );
  }

  // Nexus-IMS (Trillion Residence)
  if (
    query.includes("nexus") ||
    query.includes("ims") ||
    query.includes("trillion") ||
    query.includes("inventory management") ||
    query.includes("inventory system")
  ) {
    return (
      `**Nexus-IMS (Inventory Management System)** is an enterprise multi-warehouse inventory and asset tracking platform built for Trillion Residence:\n\n` +
      `• **Purpose**: Centralizes property asset tracking, stock movement monitoring, gatekeeper approvals, and real-time inventory valuation.\n` +
      `• **Ron's Key Contributions**:\n` +
      `  - Architected and engineered the full-stack Inventory Management System with multi-hub warehouse management.\n` +
      `  - Built the **Gatekeeper Approval Workflow** for administrative review and confirmation of stock transfers, stock-in provisioning, and stock-out deductions.\n` +
      `  - Developed the **Batch Intake Terminal** with automated barcode generation and instant SKU manifest valuation.\n` +
      `  - Built real-time **Analytics & Valuation Dashboards** with aging stock liability calculations, consumption velocity tracking, and PDF/CSV reporting.\n` +
      `• **Tech Stack**: Vue.js, Laravel, MySQL, Tailwind CSS, REST APIs.`
    );
  }

  // Contact / Hire / Email
  if (
    query.includes("contact") ||
    query.includes("hire") ||
    query.includes("email") ||
    query.includes("reach") ||
    query.includes("call") ||
    query.includes("touch") ||
    query.includes("linkedin") ||
    query.includes("available")
  ) {
    return (
      `You can connect with Ron directly through the following channels:\n\n` +
      `• **Email**: [marquez.ronrons@gmail.com](mailto:marquez.ronrons@gmail.com)\n` +
      `• **LinkedIn**: [linkedin.com/in/ronmarquez](https://www.linkedin.com/in/ronmarquez/)\n` +
      `• **GitHub**: [github.com/rnmrqz-pmc](https://github.com/rnmrqz-pmc)\n` +
      `• **Location**: Antipolo City, Philippines\n\n` +
      `Ron is open to discussions regarding new systems development opportunities, enterprise automation, and custom software projects!`
    );
  }

  // Skills / Tech stack / Technologies
  if (
    query.includes("skill") ||
    query.includes("tech") ||
    query.includes("stack") ||
    query.includes("language") ||
    query.includes("framework") ||
    query.includes("tools") ||
    query.includes("arsenal")
  ) {
    return (
      `Here is a summary of Ron's **Technical Arsenal**:\n\n` +
      `• **Frontend & Mobile**: Vue.js, React, Next.js, Flutter, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Ionic\n` +
      `• **Backend & APIs**: PHP (Laravel, CodeIgniter), Python (Django), Node.js, Express, C#\n` +
      `• **AI & Platforms**: Google Gemini, Anthropic Claude, MySQL, MariaDB, SQLite, PostgreSQL, Firebase, WordPress\n` +
      `• **Cloud, DevOps & Monitoring**: AWS (EC2, S3, RDS), Docker, Prometheus, Grafana, Git, GitLab, GitHub, Postman, Linux, CI/CD, Vite, Vercel\n\n` +
      `He specializes in architecting clean, maintainable systems with automated business workflows.`
    );
  }

  // Experience / Jobs / Companies / History
  if (
    query.includes("experience") ||
    query.includes("job") ||
    query.includes("work") ||
    query.includes("career") ||
    query.includes("history") ||
    query.includes("company") ||
    query.includes("companies")
  ) {
    return (
      `Ron has over **3+ years of professional experience** in systems development and software engineering:\n\n` +
      `1. **Power Mac Center** *(Aug 2025 — Present)*\n` +
      `   • **Systems Developer** — Developed internal enterprise systems, the Basecamp TMS platform, automated HR/inventory workflows, and API integrations.\n\n` +
      `2. **WMedLaw** *(July 2026 — Present)*\n` +
      `   • **Website Support Specialist** — Maintained client-facing web infrastructure, optimized performance, and provided technical support.\n\n` +
      `3. **Sterling Paper Group of Companies** *(July 2023 — June 2025 · 2 yrs)*\n` +
      `   • **Programmer** — Developed and maintained HR, payroll, and timekeeping systems, including SWFS and SPOTT.\n\n` +
      `4. **Volenday Philippines Inc.** *(Feb 2023 — April 2023 · 3 mos)*\n` +
      `   • **AHAmatic Engineer** — Created workflow automation scripts and business bots.`
    );
  }

  // Projects list
  if (
    query.includes("project") ||
    query.includes("works") ||
    query.includes("built")
  ) {
    return (
      `Here are Ron's primary enterprise production platforms:\n\n` +
      `1. **MobileCare Queuing** (AASP Queuing System): Real-time customer check-in kiosk and live ticket calling platform (Web Kiosk, WebSockets, Redis, Hexnode).\n` +
      `2. **Lead to Cash Portal** (L2C): Digital waiver and lead management platform for Power Mac Center and The Loop.\n` +
      `3. **PMCIE LMS** (Learning Management System): Training batch administration, module tracking, and analytics dashboard (Vue.js, Laravel, MariaDB).\n` +
      `4. **Basecamp TMS** (Training Monitoring System): Training management and scheduling with OTRS integration (Vue.js, Laravel, MariaDB).\n` +
      `5. **WMedLaw DTR** (DTR & Payroll System): Employee timekeeping and payroll system for WMedLaw (Next.js, Supabase, Vercel).\n` +
      `6. **WMedLaw Web Platform**: Official website and client intake portal for a Texas-based law firm (WordPress, PHP).\n` +
      `7. **Nexus-IMS** (Inventory Management System): Multi-warehouse inventory tracking & gatekeeper workflow for Trillion Residence (Vue.js, Laravel, MySQL).\n` +
      `8. **SWFS** (Sterling Workforce System): Comprehensive HRIS & payroll solution with BIR Tax, Alphalist, and Last Pay computation (Vue.js, CodeIgniter, MariaDB).\n` +
      `9. **SPOTT** (Sterling Paper Online Time Tracker): Mobile & web Daily Time Record (DTR) app (Ionic, Vue.js, CodeIgniter).\n` +
      `10. **ESS-PORTAL** (Employee Self-Service Portal): Centralized timekeeping and HR portal integrated with SPOTT logs (Vue.js, CodeIgniter, MySQL).\n` +
      `11. **OBS** (Onboarding System): Full recruitment and new-hire onboarding platform (Vue.js, CodeIgniter, MySQL).\n` +
      `12. **Asia CEO Forum**: Modernized Next.js platform for national business event series.\n\n` +
      `**Own product**: **Kinsena**, a Philippine payroll & timekeeping SaaS with DTR, semi-monthly payroll, and BIR/SSS/PhilHealth/Pag-IBIG reports (Next.js). Live at [kinsena-ph.com](https://kinsena-ph.com).\n\n` +
      `**Side & IoT projects**: Juala De Amor (smart bird cage), ReCSys (smart clothes-drying system), and QuickCharge-Fi (student charging & Wi-Fi station).\n\n` +
      `Ask me about any specific project (e.g. *"What is Nexus-IMS?"* or *"Tell me about the Lead to Cash Portal"*) for more details!`
    );
  }
 

  // Certifications / Certificates / Credentials
  if (
    query.includes("cert") ||
    query.includes("credential") ||
    query.includes("aws") ||
    query.includes("six sigma") ||
    query.includes("atlassian") ||
    query.includes("tesda")
  ) {
    return (
      `Ron holds several industry certifications:\n\n` +
      `• **AWS Cloud Practitioner Essentials** (AWS, 2026)\n` +
      `• **Lean Six Sigma White Belt** (Council for Six Sigma Certification, 2026)\n` +
      `• **Atlassian Agile Project Management Professional Certificate** (Atlassian, 2025)\n` +
      `• **Technical Support Fundamentals** (Google / Coursera, 2022)\n` +
      `• **IP Addressing and Subnetting** (Udemy, 2022)\n` +
      `• **Cisco Networking Foundation** (LinkedIn, 2022)\n` +
      `• **Computer System Servicing NC II** (TESDA, 2019)`
    );
  }

  // Schedule, Status & Availability
  if (
    query.includes("schedule") ||
    query.includes("availab") ||
    query.includes("status") ||
    query.includes("working hour") ||
    query.includes("free time") ||
    query.includes("what is ron doing") ||
    query.includes("doing right now") ||
    query.includes("grinding") ||
    query.includes("routine") ||
    query.includes("time")
  ) {
    const currentStatus = getMyStatus();
    return (
      `📅 **Ron's Current Status & Weekly Schedule**\n\n` +
      `• ⚡ **Current Live Status**: **"${currentStatus}"**\n\n` +
      `🕒 **Weekly Working & Availability Routine (Asia/Manila PHT / UTC+8)**:\n` +
      `• **Monday – Friday (Regular Workdays)**:\n` +
      `  - **Core Engineering / Grinding**: 08:00 AM – 05:00 PM\n` +
      `  - **Evening Free Time & Advisory Calls**: 07:00 PM – 09:30 PM\n` +
      `• **Saturday**:\n` +
      `  - **Rest**: 10:00 AM – 02:00 PM | **Active / Free Hours**: 08:00 AM – 05:00 PM\n` +
      `• **Sunday**:\n` +
      `  - **Rest**: 10:00 AM – 02:00 PM\n\n` +
      `💡 *The best window for technical consultations and discovery calls is during weekday evenings (7:00 PM – 9:30 PM PHT) or by scheduling ahead via email at [marquez.ronrons@gmail.com](mailto:marquez.ronrons@gmail.com).*`
    );
  }

  // Who is Ron / About / Overview
  if (
    query.includes("who is") ||
    query.includes("about") ||
    query.includes("ron") ||
    query.includes("hi") ||
    query.includes("hello") ||
    query.includes("hey") ||
    query.includes("rom")
  ) {
    return (
      `**Ron Marquez** is a Systems Developer based in Antipolo City, Philippines.\n\n` +
      `He specializes in architecting enterprise systems, scalable web applications, and automated digital workflows. With over 3+ years of experience across Power Mac Center, WMedLaw, Sterling Paper Group of Companies, and Volenday, he builds software solutions that solve real business problems.\n\n` +
      `Feel free to ask me about his **experience**, **technical stack**, **projects (like SWFS, Basecamp TMS, SPOTT)**, or how to **get in touch**!`
    );
  }

  // General fallback
  return (
    `Ron Marquez is a Systems Developer specializing in enterprise software, web and mobile platforms, and business automation.\n\n` +
    `You can explore his **experience**, **tech stack**, **projects (like SWFS, Basecamp TMS, SPOTT)**, or contact him directly at [marquez.ronrons@gmail.com](mailto:marquez.ronrons@gmail.com).`
  );
}
