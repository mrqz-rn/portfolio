export const jobs = [
    {
        id: 0, 
        position: 'Systems Developer', 
        company: 'Power Mac Center', 
        link: 'https://business.powermaccenter.com/',
        start: 'Aug 2025', 
        end: 'Present',
        icon: '/icons/pmc.webp', 
        monogram: 'PMC',
        color: '#db0099ff', 
        location: 'Pasig', 
        employmentType: 'Full-Time', 
        workSetup: 'Hybrid',
        summary: "I handle the end-to-end development of internal systems from analysis and coding to implementation and support. I collaborate with teams to build scalable, integrated solutions, maintain databases, and create technical documentation while supporting innovation through research and prototyping.",
        details: [
            "Handled the full system development lifecycle: analysis, design, development, testing, and implementation of internal enterprise applications.",
            "Designed and maintained system databases and ensured seamless integration between internal modules and external systems.",
            "Created system documentation, user manuals, and support materials to guide users and ensure system maintainability.",
            "Collaborated with cross-functional teams to gather requirements and deliver scalable, efficient system solutions.",
            "Researched and prototyped new technologies to support innovation and process improvements within the organization."
        ],
        skills: ['Enterprise Systems', 'Database Design', 'System Integration', 'Technical Documentation', 'Full Lifecycle Development']
    },
    // {
    //     id: 1, 
    //     position: 'Website Support Specialist', 
    //     company: 'WMedLaw', 
    //     start: 'July 2026', 
    //     end: 'Present',
    //     link: 'https://wmedlaw.com/', 
    //     icon: '/icons/wmedlaw.webp', 
    //     monogram: 'WM',
    //     color: '#0048feff', 
    //     location: 'Houston, Texas', 
    //     employmentType: 'Part-Time', 
    //     workSetup: 'Remote',
    //     summary: "I manage, maintain, and optimize the firm's website and digital assets to ensure peak performance, accessibility, and high security. I perform routine updates, troubleshoot web issues, and collaborate to deliver modern, responsive web experiences.",
    //     details: [
    //         "Maintain and monitor website health, ensuring fast load speeds, optimal uptime, and seamless responsive design across all devices.",
    //         "Diagnose and resolve frontend, CMS, and plugin issues while applying regular security patches and performance optimizations.",
    //         "Implement content, layout, and UI/UX updates to align with business objectives and enhance client engagement.",
    //         "Collaborate with team members to ensure web compliance, accessibility standards, and SEO best practices.",
    //         "Provide technical website support, troubleshooting, and continuous improvement for digital operations."
    //     ],
    //     skills: ['Website Management', 'WordPress / CMS', 'UI/UX Design', 'Performance Optimization', 'SEO & Analytics']
    // },
    {
        id: 2, 
        position: 'Programmer', 
        company: 'Sterling Paper Group of Companies',
        start: 'July 2023', 
        end: 'June 2025',
        link: 'https://www.sterlingpaper.com/',
        icon: '/icons/sterling-paper.webp',
        wideLogo: true,
        monogram: 'SP',
        color: '#ed1c24ff',
        location: 'Makati', 
        employmentType: 'Full-Time', 
        workSetup: 'On-Site',
        summary: "I developed and maintained enterprise systems, led new internal application builds, and worked closely with teams like HR and Accounting to deliver optimized digital workflows. I provided technical support and participated in Agile sprints using Scrum and Kanban to ensure timely, high-quality releases.",
        details: [
            'Designed, developed, and maintained enterprise software applications, including enhancements to legacy systems.',
            'Led the end-to-end development of new internal applications to streamline company operations and workflows.',
            'Collaborate with cross-functional teams (HR, Accounting, etc.) to identify system requirements, resolve issues, and optimize user experience.',
            'Delivered technical support and system troubleshooting to ensure business continuity and operational efficiency.',
            'Actively contributed to Agile development cycles, leveraging Scrum and Kanban methodologies to ensure timely and high-quality delivery.'
        ],
        skills: ['Software Development', 'Agile / Scrum', 'Internal Applications', 'System Troubleshooting', 'Cross-Functional Collaboration']
    },
    {
        id: 3, 
        position: 'AHAmatic Engineer', 
        company: 'Volenday Philippines Inc.', 
        start: 'Feb 2023', 
        end: 'April 2023',
        link: 'https://www.volenday.com/',
        icon: '/icons/Volenday.webp', 
        monogram: 'VP',
        color: '#b80000ff', 
        location: 'Makati', 
        employmentType: 'Intership', 
        workSetup: 'Remote',
        summary: "I built responsive web applications, integrated APIs for dynamic content, and participated in Agile sprints contributing to development cycles and real-time system improvements.",
        details: [
            'Developed well-structured, responsive web applications optimized for seamless user experience across desktop and mobile devices.',
            'Integrated APIs and database-driven content, enabling efficient data retrieval and real-time updates.',
            'Actively participated in team meetings and sprint discussions to track progress, provide updates, and contribute to problem-solving and project improvements.'
        ],
        skills: ['Web Applications', 'API Integration', 'Responsive Design', 'Agile Sprints', 'Database Driven Content']
    },
];

export const education = [
    {id: 1, degree: 'Bachelor of Science in Computer Engineering', location: "Boni, Mandaluyong City",
    school: 'Rizal Technological University', start: '2019', end: '2023', icon: '/icons/rtu.webp', color: '#0033dbff',
        details: [
            "Dean's Lister 4rd Year First Semester", 
            "Dean's Lister 3rd Year Second Semester",
            "Dean's Lister 3rd Year First Semester ",
            "Academic Achiever 2nd Year Second Semester",
        ]    
    },
    {id: 2, degree: 'TVL - Computer Programming', location: "Antipolo City",
    school: 'Antipolo City Senrior High School', start: '2017', end: '2019',  icon: '/icons/acshs.webp', color: '#00a838ff',
        details: [
            'Member of Student Academic Council', 
            'Computer Programming Strand Representative',
            'Outstanding Club Organization Achievement',
            'Outstanding Performance in Computer Programming'
        ]    
    },
];
export const certs = [
    {
      id: 0, 
      title: 'AWS Cloud Practitioner Essentials', 
      issuer: 'AWS', 
      issued: '2026', 
      icon: '/tech/aws.webp',
      details: ['']   
    },
    {
      id: 1, 
      title: 'Lean Six Sigma White Belt', 
      issuer: 'Council for Six Sigma Certification', 
      issued: '2026', 
      icon: '/certs/cssc.webp',
      details: ['']   
    },
    {
      id: 2, 
      title: 'Atlassian Agile Project Management Professional', 
      issuer: 'Atlassian', 
      issued: '2025', 
      icon: '/certs/atlassian.webp',
      details: ['']   
    },
    {
      id: 3, 
      title: 'Technical Support Fundamentals', 
      issuer: 'Google/Coursera', 
      issued: '2022', 
      icon: '/certs/coursera.webp',
      details: ['']   
    },
    {
      id: 4, 
      title: 'IP Addressing and Subnetting', 
      issuer: 'Udemy', 
      issued: '2022', 
      icon: '/certs/udemy.webp',
      details: ['']   
    },
    {
      id: 5, 
      title: 'Cisco Networking Foundation: Fundamentals of Cisco Networking', 
      issuer: 'LinkedIn', 
      issued: '2022', 
      icon: '/certs/linkedin.svg',
      details: ['']   
    },
    {
      id: 6, 
      title: 'Computer System Servicing NC II', 
      issuer: 'TESDA', 
      issued: '2019', 
      icon: '/certs/tesda.webp',
      details: ['']   
    },
];

export const works = [
  {
    id: 7,
    name: 'Mobile Care Queuing',
    overview: {
      order: 1,
      preview: 'queue' as const,
      title: 'Mobile Care Queuing System',
      summary: 'Customers check in at a kiosk and follow their place in line on a live display.',
    },
    link: "https://service-queue.mobilecareph.com",
    desc: "Queuing System",
    description: 'A real-time customer queue management system built for MobileCare, an Apple Authorized Service Provider (AASP). Streamlines customer intake, ticket dispensing, lane dispatching, and waiting area status displays via interactive kiosk stations and live boards.',
    tech: ['Web-Kiosk', 'WebSocket', 'Redis', 'Hexnode'],
    involvement: ['Design', 'Development', 'Testing', 'Deployment', 'Maintenance'],
    company: "Mobile Care",
    details: [
      "Engineered a full-stack real-time queue management system for MobileCare service centers to automate customer check-ins, service counter routing, and ticketing workflows.",
      "Developed an intuitive tablet/kiosk self-service check-in interface enabling customers to register arrivals, view information guides, and select specialized service paths including Courtesy Lane.",
      "Integrated WebSockets and asynchronous queue workers to enable instantaneous live queue number broadcasts and display updates across service counter screens with zero latency.",
      "Built a centralized technician and admin management console with role-based access to call next tickets, reassign lanes, record repair intake logs, and monitor average customer wait times.",
      "Designed and optimized database schemas to capture operational metrics, customer throughput, and peak hour trends to assist management in workforce allocation."
    ],
    images: ['works/queue/img1.webp', 'works/queue/img2.webp', 'works/queue/img3.webp', 'works/queue/kiosk.jpeg']
  },
  {
    id: 7,
    name: 'Lead to Cash Portal',
    overview: {
      order: 3,
      preview: 'l2c' as const,
      title: 'L2C Portal',
      summary: 'Digital waivers and lead tracking for Power Mac Center and The Loop.',
    },
    link: "https://rsoconnect.powermaccenter.com",
    desc: "Digital Waiver & Lead Management",
    description: 'L2C Portal is an internal lead-to-cash platform for Power Mac Center and The Loop. It digitizes customer waivers and centralizes lead management, so customer interactions can be tracked from first contact through to a completed sale.',
    tech: ['Django', 'PostgreSQL', 'Docker', 'REST API'],
    involvement: ['Design', 'Development', 'Testing', 'Deployment', 'Maintenance'],
    company: "Power Mac Center",
    details: [
      "Developed the L2C Portal, a lead-to-cash platform for Power Mac Center and The Loop that brings customer waivers and lead tracking into one system.",
      "Replaced paper-based customer waivers with digital waiver forms, making records easier to file, search, and retrieve.",
      "Built lead management workflows so staff can capture customer leads and follow each one through to conversion."
    ],
    images: ['works/l2c/img1.png']
  },
  {
    id: 6,
    name: 'PMCIE LMS',
    link: "https://pmcie.powermaccenter.com",
    desc: "Learning Management System",
    description: 'A web-based Learning Management System designed for the PMC Institute for Excellence (PMCIE) to streamline course administration, batch scheduling, trainee progress tracking, and training analytics across specialized organizational training programs.',
    tech: ['Web', 'Vue', 'Laravel', 'MariaDB', 'REST API'],
    involvement: ['Design', 'Development', 'Testing', 'Deployment', 'Maintenance'],
    company: "Power Mac Center",
    details: [
      "Architected and developed the end-to-end Learning Management System (LMS) for PMC Institute for Excellence (PMCIE), streamlining batch administration, module enrollment, and certification workflows.",
      "Built an interactive Training Analytics Overview dashboard with dynamic filtering by date ranges and training categories, visualizing key KPIs including total batches, trainee headcounts, training hours, and feedback scores.",
      "Implemented batch management and curriculum tracking for specialized tracks such as Apple Ecosystem Mastery, Customer Experience, Onboarding, START (New Hire), and Systems & Operations Compliance.",
      "Developed integrated calendar scheduling and trainee management modules allowing instructors and admins to manage class sessions, monitor attendance, and trigger automated email notifications.",
      "Designed a granular role-based access control (RBAC) structure ensuring secure permissions for System Administrators, Trainers, Trainees, and Auditors across system maintenance tools."
    ],
    images: ['works/lms/img1.webp', 'works/lms/img2.webp']
  },
  
{
  id: 1,
  name: 'Basecamp TMS',
  overview: {
    order: 4,
    preview: 'basecamp' as const,
    summary: 'Trainers schedule sessions, track certifications and review team performance.',
  },
  link: "https://tms.basecamp.com.ph",
  desc: "Training Monitoring System",
  description: 'A web-based Training Monitoring System designed to streamline the scheduling, tracking, and reporting of training activities across teams. Supports role-based access for Trainers, Supervisors, Managers, Admins, and Directors to manage training records, certifications, and performance analytics.',
  tech: ['Web', 'Vue', 'Laravel', 'MariaDB',  'OTRS Integration', ],
  involvement: ['Design', 'Development', 'Testing', 'Deployment', 'Maintenance'],
  company: "Basecamp",
  details: [
    // "As the Main Developer, I owned the project end-to-end — covering system architecture design, full-stack development, technical documentation, staging and production deployment, and ongoing system support.",
    "Built the entire platform with a role-based access control system governing six roles: Trainer, Supervisor, Assistant Supervisor, Manager/Admin, Director, and Guest — each with tailored access to training scheduling, calendar management, documentation, and reporting modules.",
    "Developed a Calendar View module giving each user a role-aware view of their training events, with support for Meetings and Leave entries, team-wide visibility for Supervisors and Managers, and training details displayed directly on each calendar entry.",
    "Designed and built an OTRS integration that automatically transfers customer and client training requests into TMS, allowing Managers to review, approve, and convert them into official training records — eliminating manual re-entry and streamlining the request-to-record workflow.",
    "I also built a reporting and analytics module with PDF, Excel, and CSV exports, integrated Google Drive for training proof submission, and developed a performance and IDP monitoring dashboard for leadership — while maintaining documentation and providing continuous user support throughout."
  ],
  images: ['works/tms/img1.webp','works/tms/img2.webp','works/tms/img3.webp']
},
    {
      id: 0, name: 'SPOTT', desc: "Sterling Paper Online Time Tracker",
      description: 'A mobile application that enables employees to accurately track their working hours. Serves as a digital Daily Time Record (DTR), streamlining time logging for improved efficiency and accuracy.',
      tech: ['Mobile', 'Web', 'Ionic', 'Vue', 'Codeigniter', 'MariaDB'],
      involvement: ['Design', 'Development', 'Production', 'Maintenance'],
      company: "Sterling Paper Group of Companies",
      details: [
        "As the Lead Developer for the SPOTT application, I am responsible for overseeing the development and implementation of key system components. I develop separate, robust RESTful APIs dedicated to handling user data and attendance logs (attlogs), ensuring secure and efficient data storage and retrieval.",
        "I have collaborate closely with the Human Resources team to transition from manual attendance tracking to a fully digitalized timekeeping system. Provide continuous support to SPOTT users, actively gathering feedback, addressing concerns, and resolving issues in a timely manner. Coordinate with stakeholders to ensure that any application adjustments align with organizational goals and user expectations."
      ],
      images: ['works/w1/img1.webp','works/w1/img2.webp','works/w1/img3.webp','works/w1/img4.webp','works/w1/img5.webp','works/w1/img6.webp']
    },

    {
      id: 2, name: 'SWFS', desc: "Sterling Workforce System",
      description: 'A modern HRIS and payroll solution built to replace legacy systems. SWFS improves efficiency, accuracy, and user experience in managing employee data, timekeeping, and payroll processes.',
      tech: ['Vue', 'Codeigniter', 'MariaDB'],
      involvement: ['Development', 'Data Migration', 'Production', 'Maintenance'],
      company: "Sterling Paper Group of Companies",
      details: [
        "As a key contributor to the development of the SWFS platform, I led the implementation of several major system modules and optimizations such as Alphalist Generation, BIR Tax Computation, Employee Clearance Processing, Last Pay Computation and more.",
        "Conducted a thorough review and restructuring of data models and business process flows to significantly improve system performance. These enhancements resulted in reduced processing times and improved overall system responsiveness.",
        "Led the migration of legacy data from the old payroll system to the newly designed database structure, ensuring data integrity, consistency, and seamless operation with the new system."
      ],
      images: [
        'works/w3/img1.webp',
        'works/w3/img2.webp',
        'works/w3/img3.webp',
        'works/w3/img4.webp',
      ]
    },

    {
      id: 3, name: 'ESS-PORTAL', desc: "Employee Self-Service Portal",
      description: "The ESS Portal is a proposed replacement for the organization's legacy timekeeping and HR request filing system. Built using modern technologies and designed with user experience in mind, this portal will serve as a centralized, self-service platform for employees and HR teams alike.",
      tech: ['Vue', 'Codeigniter', 'MySQL'],
      involvement: ['Development', 'Production', 'Maintenance'],
      company: "Sterling Paper Group of Companies",
      details: [
        "As part of the E-PORTAL system development, I was tasked with implementing the process integration for employee Daily Time Record (DTR) logs in connection with the SPOTT application.",
        "Designed logic to automatically convert raw attendance logs into formatted DTR records for use in HR, payroll, and compliance reporting."
      ],
      images: [
        'works/w4/img1.webp',
        'works/w4/img2.webp',
     
      ]
    },

    {
      id: 4, name: 'OBS', desc: "Onboarding System",
      description: 'This application is designed to streamline and manage the entire recruitment and onboarding process for Human Resources (HR) departments. It provides a comprehensive platform that facilitates every stage of hiring, from job posting and application submission, all the way through to onboarding new employees.',
      tech: ['Vue', 'Codeigniter', 'MySQL'],
      involvement: ['Design', 'Development'],
      company: "Sterling Paper Group of Companies",
      details: [
        "Restructured the application's data models to align with the organization's hierarchical structure, ensuring seamless integration with the Human Resource and Human Resource Information System (HHRIS). This included mapping positions, departments, and reporting lines accurately across systems.",
        "Redesigned and streamlined various internal workflows within the system to reduce redundancy, improve efficiency, and enhance user experience for recruiters and HR personnel."
      ],
      images: [
        'works/w5/img1.webp',
        'works/w5/img2.webp',
        'works/w5/img3.webp',
      ]
    },

    {
      id: 5, name: 'Asia CEO Forum',
      description: 'The Asia CEO Forum is the premier national business event series in the Philippines, known for its influential gatherings and the annual Asia CEO Awards. It promotes the Philippines as a leading business destination and celebrates regional leadership excellence.',
      tech: ['NextJS', 'NoSQL'],
      involvement: ['Revamp', 'Enhancement'],
      company: "Volenday",
      details: [
        "Participated in the full migration of the existing website to the Next.js framework, leveraging its performance benefits, SEO capabilities, and modern development architecture.",
        "Ensured the original UI layout and design elements were retained to maintain brand consistency, while improving core functionalities for a smoother and more engaging user experience.",
      ],
      images: [
        'works/w6/img1.webp',
        'works/w6/img2.webp',
      ]
    },
  ];


export const projects = [
  {
      id: 11,
      name: 'Kinsena',
      overview: {
        order: 2,
        preview: 'kinsena' as const,
        summary: 'Turns biometric time logs into payslips for Philippine payroll teams.',
      },
      desc: "Philippine Payroll & Timekeeping SaaS",
      description: 'A web-based payroll and timekeeping platform for Philippine HR and payroll teams. Kinsena takes biometric time logs through daily time records, semi-monthly payroll, payslips, and government reports (BIR, SSS, PhilHealth, Pag-IBIG) in one system.',
      tech: ['NextJS', 'Render', 'Cloudflare'],
      involvement: ['Product Design', 'Full-Stack Development', 'Deployment', 'Maintenance'],
      company: "Kinsena",
      link: "https://kinsena-ph.com/",
      details: [
        "Built Kinsena, a payroll and timekeeping SaaS for Philippine companies, covering the full flow from biometric time-log upload to daily time records, semi-monthly payroll runs, and payslips.",
        "Implemented Philippine payroll rules and special runs, including 13th month pay, last pay, and SDSA/loan deductions, with multi-company support and a payroll pipeline monitor for each pay period.",
        "Generated government compliance reports: BIR 1601-C, BIR Form 2316, Alphalist Schedules 1 and 2, and SSS, PhilHealth, and Pag-IBIG remittances.",
        "Secured the platform with TOTP two-factor authentication, AES-256-GCM encrypted request and response payloads using ECDH key exchange, role-based access control, and an audit log."
      ],
      images: [
        'project/kinsena/img1.webp',
        'project/kinsena/img2.webp',
        'project/kinsena/img3.webp',
        'project/kinsena/img4.webp',
        'project/kinsena/img5.webp',
        'project/kinsena/img6.webp',
        'project/kinsena/img7.webp'
      ]
    },
  {
      id: 10,
      name: 'WMedLaw DTR',
      desc: "DTR & Payroll System",
      description: 'An internal Daily Time Record (DTR) and payroll system built for WMedLaw to digitize employee timekeeping, consolidate attendance records, and support accurate payroll processing.',
      tech: ['NextJS', 'Supabase', 'Vercel'],
      involvement: ['System Design', 'Full-Stack Development', 'Database Design', 'Deployment'],
      company: "WMedLaw",
      link: "https://timekeeping-dtr.vercel.app/",
      details: [
        "Built a web-based Daily Time Record (DTR) system for WMedLaw, replacing manual time tracking with a centralized digital timekeeping workflow.",
        "Implemented the backend on Supabase for authentication and attendance data storage, with the application built in Next.js and deployed on Vercel.",
        "Connected attendance records to payroll processing so that recorded hours feed directly into payroll computation, reducing manual encoding."
      ],
      images: ['works/wmed2/img1.png','works/wmed2/img2.png','works/wmed2/img3.png','works/wmed2/img4.png','works/wmed2/img5.png','works/wmed2/img6.png']
    },
    {
      id: 8,
      name: 'WMedLaw',
      desc: "Law Firm Web Platform",
      description: 'The official digital web platform and client management portal for WMedLaw, a Texas-based legal firm. Built for high performance, accessibility, SEO visibility, and seamless client inquiry intake.',
      tech: ['Web', 'WordPress', 'PHP', 'JavaScript', 'SEO', 'UI/UX'],
      involvement: ['Frontend Architecture', 'CMS Development', 'Performance Optimization', 'SEO', 'Maintenance'],
      company: "WMedLaw",
      link: "https://wmedlaw.com/",
      details: [
        "Engineered and maintained the firm's core web platform, ensuring 99.9% uptime, rapid page speeds, and flawless responsive layouts across desktop and mobile devices.",
        "Designed and integrated responsive client intake workflows, contact funnels, and legal service directories to optimize prospective client conversion.",
        "Applied regular security patches, plugin audits, and database caching optimizations to maintain high platform security and load performance.",
        "Executed technical SEO strategies, structured metadata schemas, and web accessibility standards to increase organic client discovery and domain authority."
      ],
      images: ['works/wmed/img1.webp', 'works/wmed/img2.webp']
    },
    {
      id: 9,
      name: 'Nexus-IMS',
      desc: "Inventory Management System",
      description: 'An enterprise Inventory Management System developed for Trillion Residence to streamline property asset tracking, multi-warehouse stock movements, automated gatekeeper approval workflows, and real-time inventory valuation analytics.',
      tech: ['Web', 'Vue', 'Laravel', 'MySQL', 'TailwindCSS', 'REST API'],
      involvement: ['System Architecture', 'UI/UX Design', 'Full-Stack Development', 'Database Design'],
      company: "Trillion Residence",
      details: [
        "Architected and developed the full-stack Inventory Management System (IMS) for Trillion Residence, centralizing multi-warehouse operations, asset intake, and stock level controls.",
        "Engineered the Gatekeeper Approval Workflow requiring administrative verification for high-value stock transfers, stock-in provisioning, and stock-out deductions with immutable history logging.",
        "Built an interactive Dashboard & Analytics module visualizing total valuation, aging stock liabilities, consumption velocity, and automated stock-out risk forecasts with PDF/CSV exports.",
        "Implemented a Batch Intake Terminal with automatic barcode generation, instant SKU manifest value calculation, and multi-category filtering across facilities and operations.",
        "Designed role-based access control (RBAC) ensuring secure permissions across warehouse supervisors, site engineers, and administrative auditors."
      ],
      images: [
        'project/ims/img1.webp',
        'project/ims/img2.webp',
        'project/ims/img3.webp',
        'project/ims/img4.webp',
        'project/ims/img5.webp',
        'project/ims/img6.webp'
      ]
    },
    // {
    //   id: 0, name: 'E-Portfolio',
    //   description: 'A personal website designed to help me showcase my work and achievements in a professional manner online.',
    //   tech: ['NextJS', 'Tailwind'],
    //   images: ['project/portfolio/img1.webp', 'project/portfolio/img2.webp']
    // },

    {
      id: 1, name: 'Juala De Amor',
      description: 'IoT-enabled smart cage system designed for pet bird owners who want to ensure optimal care, safety, and comfort for their avian companions.',
      tech: ['Android', 'Arduino', 'Firebase'],
      images: ['project/juala/img1.webp', 'project/juala/img2.webp', 'project/juala/img3.webp', 'project/juala/img3.webp', 'project/juala/img5.webp']
    },

    {
      id: 2, name: 'ReCSys',
      description: 'An automated IoT-based smart drying system designed to help users conveniently dry clothes outdoors while protecting them from unpredictable weather conditions such as sudden rain or intense sunlight.',
      tech: ['Android', 'Arduino', 'Firebase'],
      images: ['project/recsys/img1.webp', 'project/recsys/img2.webp', 'project/recsys/img3.webp', 'project/recsys/img4.webp', 'project/recsys/img5.webp']
    },

    {
      id: 3, name: 'QuickCharge-Fi',
      description: 'Budget-friendly charging and Wi-Fi solution aimed at students in shared spaces such as libraries, dormitories, study halls, and campus common areas. The system offers rapid device charging ports along with reliable Wi-Fi access, optimized for high user traffic at minimal cost.',
      tech: ['Android', 'Arduino', 'PHP', 'MySQL'],
      images: ['project/quick/img1.webp', 'project/quick/img2.webp', 'project/quick/img3.webp', 'project/quick/img4.webp', 'project/quick/img5.webp','project/quick/img6.webp','project/quick/img7.webp']
    },

    // {
    //   id: 4, name: 'BlueThunder',
    //   description: 'An E-commerce website with a CRUD for managging the products. ',
    //   tech: ['Bootstrap', 'PHP', 'MySQL'],
    //   images: ['project/bluethunder/img1.webp', 'project/bluethunder/img2.webp', 'project/bluethunder/img3.webp']
    // },
    // {
    //   id: 5, name: 'Enrollment System',
    //   description: 'Simple CRUD application built with Java, featuring a database powered by MS Access. It provides an efficient solution for managing student enrollment data.',
    //   tech: ['Java', 'MS Access'],
    //   images: ['project/enroll/img1.webp','project/enroll/img2.webp','project/enroll/img3.webp','project/enroll/img4.webp']
    // },
    // {
    //   id: 6, name: 'EAITH',
    //   description: "EAITH is an engaging and challenging word-guessing game designed for play directly on your computer. It's a personalized take on the classic Hangman game, offering a fresh and entertaining twist on the traditional experience",
    //   tech: ['Java', 'MS Access'],
    //   images: ['project/eaith/img1.webp','project/eaith/img2.webp','project/eaith/img3.webp']
    // },
  ];

export const services = [
    {
        id: 1, 
        name: 'Software & Systems Engineering', 
        color: "#2500caff",
        tagline: 'Enterprise Applications & Embedded Systems',
        priceBadge: 'Custom Scope / Commission',
        iconType: 'code',
        summary: 'End-to-end engineering of scalable enterprise software architectures, reactive web and mobile platforms, and embedded microcontroller systems.',
        jobs: [
            {
                id: 0, 
                title: 'Custom Business Systems (CRM, HRIS, LMS)',
                description: 'End-to-end development of management systems such as CRM, HRIS, Inventory (IMS), LMS, and Quality Management (QMS) suites.',
                badge: 'CRM · HRIS · Inventory · LMS · QMS'
            },
            {
                id: 1, 
                title: 'Web & Mobile App Development',
                description: 'Fast, responsive web applications and mobile apps (iOS & Android) built with modern frameworks and reliable APIs.'
            },
            {
                id: 2, 
                title: 'AI Integrations & Smart Automation',
                description: 'Adding AI chatbots, automated document processing, and smart automated workflows to boost business productivity.'
            },
            {
                id: 3, 
                title: 'Open-Source System Customization',
                description: 'Installing, modifying, and customizing open-source software and tools to perfectly match your team’s workflow.'
            },
            {
                id: 4, 
                title: 'IoT & Smart Device Programming',
                description: 'Writing firmware and code for microcontrollers (Arduino, ESP32), sensor monitoring, automated relays, and motors.'
            },
            {
                id: 5, 
                title: 'Circuit & Hardware Prototype Design',
                description: 'Designing electronic schematics, circuit board layouts, and assembling working hardware prototypes.'
            },
        ]
    },
    {
        id: 3, 
        name: 'Technical Advisory & Consulting', 
        color: "#eff300ff",
        tagline: 'Architecture, Feasibility & Workflow Optimization',
        iconType: 'consulting',
        summary: 'Strategic technical guidance, systems architecture evaluation, and engineering mentorship for startups, enterprises, and academic capstones.',
        pricing: [
            { duration: '20 mins', price: 'Free', note: 'Discovery Session' },
            { duration: 'Hourly Retainer', price: '₱1,000 / hr', note: 'Technical Advisory' },
        ],
        jobs: [
            {
                id: 0, 
                title: 'System Design & Tech Stack Selection',
                description: 'Helping you choose the best technologies, database architecture, and frameworks tailored to your application.'
            },
            {
                id: 1, 
                title: 'Project Planning & Feasibility Roadmap',
                description: 'Breaking down requirements into realistic development milestones, timeline estimates, and budget planning.'
            },
            {
                id: 2, 
                title: 'Workflow Automation & App Integrations',
                description: 'Connecting third-party APIs, CRM/ERP tools, webhook automations, and streamlining repetitive manual tasks.'
            },
            {
                id: 3, 
                title: 'Hardware Parts & Component Sourcing',
                description: 'Advising on the right microcontrollers (Arduino/ESP32), sensors, power supplies, and electronic components.'
            },
            {
                id: 4, 
                title: 'Code Review & Developer Guidance',
                description: 'Hands-on codebase auditing, debugging assistance, architecture reviews, and engineering mentorship.'
            },
        ]
    },
    {
        id: 2, 
        name: 'Hardware / Mobile & PC Service', 
        color: "#00a516ff",
        tagline: 'Diagnostics, Maintenance & Repairs',
        iconType: 'hardware',
        summary: 'Professional hardware diagnostics, clean OS installation, deep cleaning, component upgrades, and screen repairs for workstations and laptops.',
        jobs: [
            {
                id: 0, 
                title: 'Basic diagnosis / checkup',
                price: '₱600',
                description: 'Comprehensive hardware diagnostic screening and fault isolation.'
            },
            {
                id: 1, 
                title: 'OS reinstall',
                price: '₱1,200',
                description: 'Clean operating system installation, driver setup, and initial configuration.'
            },
            {
                id: 2, 
                title: 'PC cleaning / dust removal',
                price: '₱800',
                description: 'Deep interior de-dusting, fan cleaning, and thermal paste reapplication.'
            },
            {
                id: 3, 
                title: 'Hardware installation (RAM, SSD, GPU, etc.)',
                price: '₱600',
                description: 'Installation and testing of RAM, SSD, GPU, power supplies, or internal peripherals.'
            },
            {
                id: 4, 
                title: 'Laptop screen replacement',
                price: '₱2.5k – ₱8k+',
                priceNote: 'depending on unit model',
                description: 'Display panel replacement and calibration for cracked or damaged laptop screens.'
            },
        ]
    },
];

export const skills = [
    {id: 0, type: "Language", color: "#00a516ff", items: [
        {id: 0, name: "HTML", icon: "html.webp"},
        {id: 1, name: "CSS", icon: "css.webp"},
        {id: 2, name: "Javascript", icon: "javascript.webp"},
        {id: 3, name: "Typescript", icon: "typescript.webp"},
        {id: 4, name: "PHP", icon: "php.webp"},
        {id: 5, name: "Python", icon: "python.webp"},
        {id: 6, name: "Java", icon: "java.webp"},
        {id: 7, name: "C++", icon: "c+.webp"},
        {id: 8, name: "Visual Basic", icon: "vb.webp"},
    ]},
    {id: 1, type: "Framework", color: "#3b82f6", items: [
        {id: 0, name: "VueJS", icon: "vue.webp"},
        {id: 1, name: "React", icon: "react.webp"},
        {id: 2, name: "NextJS", icon: "next.webp"},
        {id: 3, name: "Laravel", icon: "laravel.webp"},
        {id: 4, name: "Django", icon: "django.webp"},
        {id: 5, name: "Flutter", icon: "flutter.webp"},
        {id: 6, name: "Ionic", icon: "ionic.webp"},
        {id: 7, name: "TailwindCSS", icon: "tailwind.webp"},
        {id: 8, name: "Vuetify", icon: "vuetify.webp"},
        {id: 9, name: "Express", icon: "express.webp"},
        {id: 10, name: "CodeIgniter", icon: "codeigniter.webp"},
    ]},
    {id: 3, type: "Tools", color: "#ad00cfff", items: [
        {id: 0, name: "Git", icon: "git.webp"},
        {id: 1, name: "Gitlab", icon: "gitlab.webp"},
        {id: 2, name: "Github", icon: "github.webp"},
        {id: 3, name: "Docker", icon: "docker.webp"},
        {id: 4, name: "Prometheus", icon: "prometheus.webp"},
        {id: 5, name: "Grafana", icon: "grafana.webp"},
        {id: 6, name: "Postman", icon: "postman.webp"},
        {id: 7, name: "Photoshop", icon: "photoshop.webp"},
        {id: 8, name: "Figma", icon: "figma.webp"},
    ]},
    {id: 2, type: "Other Technologies / Platform", color: "#da6900ff", items: [
        {id: 0, name: "MySQL", icon: "mysql.webp"},
        {id: 1, name: "AWS", icon: "aws.webp"},
        {id: 2, name: "Firebase", icon: "firebase.webp"},
        {id: 3, name: "WordPress", icon: "wordpress.svg"},
        {id: 4, name: "Gemini", icon: "gemini.svg"},
        {id: 5, name: "Claude", icon: "claude.svg"},
    ]},
]


export const schedule = [
    {id: 0, type: "Rest",    day: "Saturday",   
        start: "10:00:00 AM", end: "02:00:00 PM",
        free_in: "08:00:00 AM", free_out: "05:00:00 PM"},
    {id: 1, type: "Regular", day: "Monday",     
        start: "08:00:00 AM", end: "05:00:00 PM",
        free_in: "07:00:00 PM", free_out: "09:30:00 PM"},
    {id: 2, type: "Regular", day: "Tuesday",    
        start: "08:00:00 AM", end: "05:00:00 PM",
        free_in: "07:00:00 PM", free_out: "09:30:00 PM"},
    {id: 3, type: "Regular", day: "Wednesday",  
        start: "08:00:00 AM", end: "05:00:00 PM",
        free_in: "07:00:00 PM", free_out: "09:30:00 PM"},
    {id: 4, type: "Regular", day: "Thursday",   
        start: "08:00:00 AM", end: "05:00:00 PM",
        free_in: "07:00:00 PM", free_out: "09:30:00 PM"},
    {id: 5, type: "Regular", day: "Friday",     
        start: "08:00:00 AM", end: "05:00:00 PM",
        free_in: "07:00:00 PM", free_out: "09:30:00 PM"},
    {id: 6, type: "Rest",    day: "Sunday",     
        start: "10:00:00 AM", end: "02:00:00 PM",},
];

function parseHour(timeStr: string): number {
  const [time, meridiem] = timeStr.split(' ');
  const [hours] = time.split(':').map(Number);
  
  if (meridiem === 'AM') {
    return hours === 12 ? 0 : hours;
  } else {
    return hours === 12 ? 12 : hours + 12;
  }
}

export function getMyStatus() {
    const currentHours = new Date().getHours();
    const currentDay = new Date().toLocaleString('en-US', { weekday: 'long' });

    if (currentHours >= 23 || currentHours < 6) {
        return "I'm sleeping";
    }

    const currentSchedule = schedule.find(s => s.day === currentDay);
    if (!currentSchedule) return "Status Unknown";

    const startHour = parseHour(currentSchedule.start);
    const endHour = parseHour(currentSchedule.end);

    if (currentSchedule.type === "Rest") {
        return "I'm resting";
    } else if (startHour <= currentHours && endHour >= currentHours) {
        return "I'm grinding";
    } else if (startHour > currentHours) {
        return "I'm starting my day";
    } else if (endHour <= currentHours && endHour + 2 > currentHours) {
        return "I'm waiting to clock out";
    } else if (endHour <= currentHours) {
        return "I'm having free time";
    }

    return "Status Unknown";
}
