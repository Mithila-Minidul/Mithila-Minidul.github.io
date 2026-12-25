export interface Project {
  title: string;
  summary: string;
  tags: string[];
  repositoryUrl?: string;
  isPrivateRepo?: boolean;
  teamMembers?: { name: string; github: string; avatarUrl: string }[];
  showStackIcons?: boolean;
  details?: {
    overview: string;
    highlights: { title: string; text: string }[];
  };
  previews?: { src: string; alt: string }[];
}

export const projects: Project[] = [
  {
    title: 'BoardMate',
    summary: 'A location-aware housing marketplace connecting boarding seekers with property owners.',
    tags: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Tailwind CSS'],
    repositoryUrl: '',
    isPrivateRepo: true,
    teamMembers: [ // NEW: Team member avatars
      { 
        name: 'Mithila Minidul', 
        github: 'https://github.com/Mithila-Minidul', 
        avatarUrl: 'https://github.com/Mithila-Minidul.png' 
      },
      { 
        name: 'Binuk32', 
        github: 'https://github.com/Binuk32', 
        avatarUrl: 'https://github.com/Binuk32.png' 
      }
    ],
    showStackIcons: true,
    previews: [
      { src: '/projects/boardmate/admin-ss/01-AdminLogin.png', alt: 'Project BoardMate preview: admin login' },
      { src: '/projects/boardmate/admin-ss/02-AdminDashboard.png', alt: 'Project BoardMate preview: admin dashboard' },
      { src: '/projects/boardmate/admin-ss/03-AdminUserPage.png', alt: 'Project BoardMate preview: admin user management' },
      { src: '/projects/boardmate/admin-ss/04-AdminUserPage2.png', alt: 'Project BoardMate preview: admin user details' },
      { src: '/projects/boardmate/admin-ss/05-AdminNotification.png', alt: 'Project BoardMate preview: admin notifications' },
      { src: '/projects/boardmate/admin-ss/06-AdminLeaderBoard.png', alt: 'Project BoardMate preview: admin leaderboard' },
      { src: '/projects/boardmate/admin-ss/07-AdminReport.png', alt: 'Project BoardMate preview: admin reports' },
      { src: '/projects/boardmate/app-ss/12-AppLogin.jpeg', alt: 'Project BoardMate preview: App user login' },
      { src: '/projects/boardmate/app-ss/13-AppForgot-Password.jpeg', alt: 'Project BoardMate preview: password recovery' },
      { src: '/projects/boardmate/app-ss/16-AppRegister.jpeg', alt: 'Project BoardMate preview: App user registration' },
      { src: '/projects/boardmate/app-ss/09-AppMenu.jpeg', alt: 'Project BoardMate preview: app menu' },
      { src: '/projects/boardmate/app-ss/08-AppFinderDashboard.jpeg', alt: 'Project BoardMate preview: finder dashboard' },
      { src: '/projects/boardmate/app-ss/14-AppFinderBoardingView.jpeg', alt: 'Project BoardMate preview: boarding details' },
      { src: '/projects/boardmate/app-ss/17-AppBoardingSave.jpeg', alt: 'Project BoardMate preview: saved boarding listings' },
      { src: '/projects/boardmate/app-ss/11-AppMap.jpeg', alt: 'Project BoardMate preview: property map' },
      { src: '/projects/boardmate/app-ss/03-AppChatHome.jpeg', alt: 'Project BoardMate preview: owner chat inbox' },
      { src: '/projects/boardmate/app-ss/10-AppChat.jpeg', alt: 'Project BoardMate preview: messaging conversation' },
      { src: '/projects/boardmate/app-ss/15-AppNotification.jpeg', alt: 'Project BoardMate preview: app notifications' },
      { src: '/projects/boardmate/app-ss/01-AppOwnerDasboard.jpeg', alt: 'Project BoardMate preview: owner dashboard' },
      { src: '/projects/boardmate/app-ss/06-AppOwnerAddProperty.jpeg', alt: 'Project BoardMate preview: add property' },
      { src: '/projects/boardmate/app-ss/02-AppOwnerRequest.jpeg', alt: 'Project BoardMate preview: owner requests' },
      { src: '/projects/boardmate/app-ss/04-AppOwnerReviewView.jpeg', alt: 'Project BoardMate preview: owner reviews' },
      { src: '/projects/boardmate/app-ss/05-AppOwnerGame.jpeg', alt: 'Project BoardMate preview: owner gamification' },
      { src: '/projects/boardmate/app-ss/07-AppHelpCenter.jpeg', alt: 'Project BoardMate preview: help center' },
    ],
    details: {
      overview:
        'BoardMate is a location-aware housing marketplace that connects Finders looking for boardings with Owners who publish properties. Users can discover nearby boardings with selectable radius options (5 km API default), browse multiple property types, schedule visits by proposing preferred time slots for owner confirmation, and communicate through in-app chat with push notifications. The app includes dual Finder/Owner registration with SMS OTP phone verification, an owner NIC verification workflow reviewed by admins, email OTP password reset, saved listings, account management, light/dark/system themes, and an optional university proximity search for students.',
      highlights: [
      {
        title: 'Dual Registration & Verification',
        text: 'Separate Finder and Owner registration flows with SMS OTP phone verification via Text.lk for registration and phone number changes, required NIC photo upload for owners, and an admin NIC review workflow with approval, rejection reasons, and resubmission.',
      },
      {
        title: 'Location-Based Discovery',
        text: 'Find nearby boardings with selectable radius options (5–30 km or All, with a 5 km API default), browse single rooms, shared rooms, annexes, and apartments, explore listings on an interactive map, and use optional university proximity search for students.',
      },
      {
        title: 'Visit Scheduling & Notifications',
        text: 'Finders propose up to five preferred visit time slots; owners confirm a chosen slot or decline, finders can cancel, and status changes trigger in-app and push notifications.',
      },
      {
        title: 'In-App Chat',
        text: 'Polling-based chat supports text, Cloudinary-hosted images, location pins, replies, reactions, and message deletion, with unread counts and push notifications delivered through Expo.',
      },
      {
        title: 'Reviews, Reports & Feedback',
        text: 'Users can leave one review per boarding and edit or delete their own; owners are notified, admins can hide or delete reviews and act on listing reports, and users can submit app feedback.',
      },
      {
        title: 'Saved Listings & Account Controls',
        text: 'Save favourite boardings, update profile details, change password, change phone number via SMS OTP, switch between light, dark, and system themes, and delete your account with associated data cleanup.',
      },
      {
        title: 'Owner Tools & Admin Console',
        text: 'Owners get a dedicated dashboard and a monthly challenge with five tracked tasks, while the React admin console provides user and listing management, NIC verification, immediate or scheduled push broadcasts, audit logs, a favourites leaderboard, and CSV/PDF report exports.',
      },
      ],
    },
  },
  {
    title: 'TripCraft',
    summary:
      'AI-assisted travel planning platform for Sri Lanka that pairs a 4-agent Gemini workflow with human Travel Agent approval, role-based web dashboards, a Flutter traveler app, PayHere payments, and QR check-in.',
    tags: ['React', 'Python', 'Flutter', '.NET', 'PostgreSQL'],
    repositoryUrl: 'https://github.com/Mithila-Minidul/Travel-Planning-Itinerary-Platform',
    teamMembers: [ // NEW: Team member avatars
      { 
        name: 'Mithila Minidul', 
        github: 'https://github.com/Mithila-Minidul', 
        avatarUrl: 'https://github.com/Mithila-Minidul.png' 
      },
      { 
        name: 'Weeravaradhana', 
        github: 'https://github.com/Weeravaradhana', 
        avatarUrl: 'https://github.com/Weeravaradhana.png' 
      },
      { 
        name: 'TharukaDarshana', 
        github: 'https://github.com/TharukaDarshana', 
        avatarUrl: 'https://github.com/TharukaDarshana.png' 
      },
      { 
        name: 'Dilum', 
        github: 'https://github.com/it24100115', 
        avatarUrl: 'https://github.com/it24100115.png' 
      }
    ],
    showStackIcons: true,
    previews: [
      { src: '/projects/tripcraft/01-home.png', alt: 'Project tripcraft preview: Landing Page' },
      { src: '/projects/tripcraft/02-register.png', alt: 'Project tripcraft  preview: Register Page' },
      { src: '/projects/tripcraft/03-login.png', alt: 'Project tripcraft  preview: Login Page' },
      { src: '/projects/tripcraft/04-admin1.png', alt: 'Project tripcraft  preview: Admin Dashboard - 1' },
      { src: '/projects/tripcraft/03-admin2.png', alt: 'Project tripcraft  preview: Admin Dashboard - 2' },
      { src: '/projects/tripcraft/04-admin2.png', alt: 'Project tripcraft  preview: Admin AI Experince Manage Page' },
      { src: '/projects/tripcraft/05-admin3.png', alt: 'Project tripcraft  preview: Admin AI Performance Page ' },
      { src: '/projects/tripcraft/06-TravelAgent1.png', alt: 'Project tripcraft  preview: Travel Agent Dashboard ' },
      { src: '/projects/tripcraft/07-TripForTravelAgent2.png', alt: 'Project tripcraft  preview: Travel Agent AI generated trip Page - 1 ' },
      { src: '/projects/tripcraft/08-TripForTravelAgent3.png', alt: 'Project tripcraft  preview: Travel Agent AI generated trip Page - 2  ' },
      { src: '/projects/tripcraft/09-TripForTravelAgent4.png', alt: 'Project tripcraft  preview: Travel Agent AI Execution log Page' },
      { src: '/projects/tripcraft/10-Guide1.png', alt: 'Project tripcraft  preview: Local Guide Dashboard' },
      { src: '/projects/tripcraft/11-Guide2.png', alt: 'Project tripcraft  preview: Local Guide Experience Page' },
      { src: '/projects/tripcraft/12-Guide3.png', alt: 'Project tripcraft  preview: Local Guide Reviews & Rating Page' },
      { src: '/projects/tripcraft/13-mobile1.png', alt: 'Project tripcraft  preview: Mobile login Page' },
      { src: '/projects/tripcraft/14-mobile2.png', alt: 'Project tripcraft  preview: Mobile register Page' },
      { src: '/projects/tripcraft/15-mobile3.png', alt: 'Project tripcraft  preview: Mobile Dashboard' },
      { src: '/projects/tripcraft/16-mobile4.png', alt: 'Project tripcraft  preview: Mobile Experience Browsing Page' },
      { src: '/projects/tripcraft/17-mobile5.png', alt: 'Project tripcraft  preview: Mobile Trip Creating' },
      { src: '/projects/tripcraft/18-mobile6.png', alt: 'Project tripcraft  preview: Mobile Payhere Payment Page' },
      { src: '/projects/tripcraft/19-mobile7.png', alt: 'Project tripcraft  preview: Mobile QR Confirmation Page' },

    ],
    details: {
      overview:
        'TripCraft is a multi-client travel planning and itinerary platform for Sri Lanka that combines a React/Vite web app for Admin, Travel Agents and Local Guides, a Flutter mobile app for Travelers, an ASP.NET Core 8 REST API with EF Core and PostgreSQL, and an isolated Python/FastAPI Agentic AI microservice built with LangChain and Google Gemini. Travelers can plan budget-aware trips, browse weather-matched experiences, book and pay via PayHere, check in with QR codes, and leave reviews — while Travel Agents keep final approval authority over every AI-generated itinerary. The AI service never touches the database or clients directly; it works through allow-listed backend tools and persists each workflow run and ordered execution log for auditing.',
      highlights: [
        {
          title: 'Four-Agent Agentic AI Workflow',
          text: 'Planner → Research → Budget → Approval agents orchestrated by FastAPI, LangChain and Google Gemini. Agents return structured schemas, consult allow-listed backend tools for experiences and weather, and apply deterministic budget and approval rules instead of trusting the LLM with critical constraints.',
        },
        {
          title: 'Weather-Aware Experience Research',
          text: 'The Research agent combines destination, dates, interests, pace and budget with OpenWeatherMap forecasts via backend tools, marking each recommended experience as weather-suitable so itineraries match both traveler preferences and local conditions.',
        },
        {
          title: 'Human-in-the-Loop Control',
          text: 'Every AI-generated itinerary starts as pending and requires a Travel Agent to approve or reject it with a reason through the AI Review Queue. Only approved trips can be booked by travelers, so AI never becomes the final operational authority.',
        },
        {
          title: 'AI Observability & Audit Trail',
          text: 'Each run is persisted as an AgentWorkflow with ordered AgentExecutionLog entries capturing agent steps, timing and decisions. Travel Agents can inspect execution logs and AI performance dashboards to debug or improve plans.',
        },
        {
          title: 'Complete Traveler Mobile Journey',
          text: 'Flutter + Provider app for travelers with AI trip building, destination and experience browsing, booking management, PayHere sandbox checkout, QR confirmation and check-in, reviews and profile with secure token storage.',
        },
        {
          title: 'Role-Based Web Dashboards',
          text: 'React/Vite + Tailwind CSS, MUI and Recharts web app for Admin, Travel Agent and Local Guide. Includes guide approvals, destination/category/experience management, trip and AI review queues, booking check-ins, review replies, earnings, analytics, payment and refund dashboards.',
        },
        {
          title: 'Payments, Refunds & Trust',
          text: 'PayHere checkout uses hash-verified payment initiation and server-side verification, backed by tiered refund rules (100% at 7+ days, 50% at 3–6 days, 25% at 1–2 days, none within 24 hours), admin refund processing, Cloudinary media uploads and traveler reviews with guide replies.',
        },
        {
          title: 'Tested & Independently Deployable',
          text: 'Covered by xUnit backend tests (auth, booking/payment rules, refunds, PayHere gateway), pytest AI agent and workflow tests, React/Flutter tests and a Postman AI workflow E2E collection. React on Vercel, .NET API and FastAPI on Railway, PostgreSQL on Supabase, with Cloudinary and OpenWeatherMap integrations.',
        },
      ],
    },
  },
  {
  title: 'MediCore',
  summary:
    'A role-based hospital management platform unifying patient care, appointments, clinical records, admissions, laboratory, pharmacy, billing, staff, reporting and administration in one secure workspace.',
  tags: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'NestJS',
    'Node.js',
    'Prisma',
    'PostgreSQL',
    'Supabase',
    'Cloudinary',
    'Vercel',
  ],
  repositoryUrl:
    'https://github.com/Mithila-Minidul/Hospital-Management-System',
  teamMembers: [
    {
      name: 'Mithila Minidul',
      github: 'https://github.com/Mithila-Minidul',
      avatarUrl: 'https://github.com/Mithila-Minidul.png',
    },
  ],
  showStackIcons: true,
  previews: [
    { src: '/projects/medicore/01.png', alt: 'Project MediCore preview: Landing Page' },
    { src: '/projects/medicore/02.png', alt: 'Project MediCore preview: Signin Page' },
    { src: '/projects/medicore/03.png', alt: 'Project MediCore preview: Signup Page'  },
    { src: '/projects/medicore/04.png', alt: 'Project MediCore preview: Admin Dashboard' },
    { src: '/projects/medicore/05.png', alt: 'Project MediCore preview: Patients Page' },
    { src: '/projects/medicore/06.png', alt: 'Project MediCore preview: Appointments Page' },
    { src: '/projects/medicore/07.png', alt: 'Project MediCore preview: Patient Appointment Details Page' },
    { src: '/projects/medicore/08.png', alt: 'Project MediCore preview: Patients Admissions Page' },
    { src: '/projects/medicore/09.png', alt: 'Project MediCore preview: Laboratory Page' },
    { src: '/projects/medicore/10.png', alt: 'Project MediCore preview: Billing Invoice Creation' },
    { src: '/projects/medicore/11.png', alt: 'Project MediCore preview: Staff Attendance Page' },
    { src: '/projects/medicore/12.png', alt: 'Project MediCore preview: Clinic Scheduling Page' },
    { src: '/projects/medicore/13.png', alt: 'Project MediCore preview: Doctor Profiles Page' },
    { src: '/projects/medicore/14.png', alt: 'Project MediCore preview: MediCore Reports Section' },
    { src: '/projects/medicore/15.png', alt: 'Project MediCore preview: PDF Creation' },
    { src: '/projects/medicore/16.png', alt: 'Project MediCore preview: MediCore Administation Panel' },
    { src: '/projects/medicore/17.png', alt: 'Project MediCore preview: MediCore Audit trail' },
  ],
  details: {
    overview:
      'MediCore is a full-stack hospital management system that brings patient care, appointments, clinical records, admissions, laboratory, pharmacy, billing, staff management, reporting and administration into a single role-aware workspace. Seven built-in roles — Admin, Doctor, Nurse, Receptionist, Lab, Pharmacist, Accountant — see only the modules and actions their permissions allow. Every dashboard, list and report is backed by a NestJS and Prisma API over PostgreSQL, with Cloudinary-managed media, secure cookie-based JWT sessions and audit logging. The frontend is built with Next.js 16, React 19 and Tailwind CSS v4, while the backend runs on NestJS 12 and Prisma 7 with Supabase PostgreSQL. It is deployed using Vercel for the frontend and a free SnapDeploy container for the backend.',
    highlights: [
      {
        title: 'Role-Based Hospital Workspace',
        text: 'Seven distinct roles with backend-enforced permissions for Admin, Doctor, Nurse, Receptionist, Lab, Pharmacist, Accountant. Admins manage users, roles, access requests, permissions and the complete audit trail.',
      },
      {
        title: 'Patient Management & Admin Deletion',
        text: 'Register, search, edit and review complete patient profiles with avatars, demographics, contact details and visit history. Admins can remove patients with cascading cleanup of related records.',
      },
      {
        title: 'Smart Appointment Booking',
        text: 'Book, reschedule, cancel and check in patients with daily clinic lists. The booking modal includes type-to-search patient and doctor pickers with avatar previews, keyboard navigation, scrolling selection and full validation.',
      },
      {
        title: 'Complete Clinical Modules',
        text: 'End-to-end management of medical records, admissions and ward/bed allocation, transfers, observations, discharge, laboratory test catalog and orders, sample tracking, result verification, pharmacy inventory, expiry monitoring, prescriptions and dispensing.',
      },
      {
        title: 'Billing & Financial Operations',
        text: 'Generate invoices from patient activity, record payments and adjustments, and track outstanding balances with dedicated Accountant access and revenue reporting.',
      },
      {
        title: 'Live Dashboards & Reports',
        text: 'Role-specific dashboards and detailed operational reports covering clinical activity, laboratory, pharmacy, patients, appointments, staff and revenue — all populated live from the backend database with no hardcoded data.',
      },
      {
        title: 'Staff & Department Management',
        text: 'Maintain doctors and employees, departments, duty schedules, attendance and leave records, along with profile management and Cloudinary-backed doctor and user photos.',
      },
      {
        title: 'Secure Authentication & Sessions',
        text: 'JWT access and refresh tokens stored in HTTP-only cookies with automatic session refresh, remember-me support, Argon2 password hashing, email-domain allowlisted registration, admin approval, CORS allowlisting and production-grade Secure SameSite=None cookies.',
      },
      {
        title: 'Deployment-Ready Full-Stack Architecture',
        text: 'Next.js 16.5, React 19 and Tailwind CSS v4 on the frontend; NestJS 12, Prisma 7, PostgreSQL on Supabase and Cloudinary on the backend. Prisma migrations, pooled and direct database connections, Vercel and SnapDeploy hosting, and free-tier sleep/wake handling are all configured.',
      },
    ],
  },
},
  /*{
    title: 'Project four',
    summary: 'Replace with your next project, or remove this card and the grid will adapt.',
    tags: ['Your', 'Stack'],
    previews: [
      { src: '/projects/project-four/01-overview.svg', alt: 'Project four mock preview: overview' },
      { src: '/projects/project-four/02-architecture.svg', alt: 'Project four mock preview: architecture view' },
      { src: '/projects/project-four/03-metrics.svg', alt: 'Project four mock preview: metrics view' },
      { src: '/projects/project-four/04-release.svg', alt: 'Project four mock preview: release view' },
    ],
    details: {
      overview:
        'Longer mock content for testing a featured card with a larger set of project details. Replace this sample with a clear explanation of the problem, your role, the solution, and the result.',
      highlights: [
        {
          title: 'User experience',
          text: 'Explain how the interface supports the primary task and makes the experience easier to understand.',
        },
        {
          title: 'System design',
          text: 'Describe the structure of the application and how its main parts communicate.',
        },
        {
          title: 'Technical challenge',
          text: 'Share a complex implementation detail and how you approached it.',
        },
        {
          title: 'Result',
          text: 'Replace with a measurable outcome, user benefit, or meaningful learning.',
        },
      ],
    },
  }, */
];