export const templates = [
  {
    id: "job-app",
    category: "Entry-Level",
    title: "Job Application",
    description: "Apply for a full-time role with confidence and clarity.",
    icon: "Briefcase",
  },
  {
    id: "internship",
    category: "Internship",
    title: "Internship Application",
    description: "Reach out to employers for internship opportunities.",
    icon: "GraduationCap",
  },
  {
    id: "graduate-trainee",
    category: "Graduate Trainee",
    title: "Graduate Trainee",
    description: "Craft polished graduate trainee applications.",
    icon: "Student",
  },
  {
    id: "follow-up",
    category: "Entry-Level",
    title: "Follow-up Email",
    description: "Politely follow up after applying or interviewing.",
    icon: "PaperPlaneTilt",
  },
  {
    id: "thank-you",
    category: "Entry-Level",
    title: "Thank You Email",
    description: "Send a warm thank you after an interview.",
    icon: "Heart",
  },
  {
    id: "interview-confirm",
    category: "Entry-Level",
    title: "Interview Confirmation",
    description: "Confirm interview attendance professionally.",
    icon: "CalendarCheck",
  },
  {
    id: "interview-reschedule",
    category: "Entry-Level",
    title: "Interview Reschedule",
    description: "Request a reschedule with courtesy.",
    icon: "ClockCounterClockwise",
  },
  {
    id: "offer-accept",
    category: "Experienced",
    title: "Offer Acceptance",
    description: "Accept a job offer with grace and gratitude.",
    icon: "SealCheck",
  },
  {
    id: "offer-reject",
    category: "Experienced",
    title: "Offer Rejection",
    description: "Decline an offer while keeping doors open.",
    icon: "XCircle",
  },
  {
    id: "salary-negotiation",
    category: "Experienced",
    title: "Salary Negotiation",
    description: "Negotiate compensation confidently.",
    icon: "CurrencyDollar",
  },
  {
    id: "referral",
    category: "Remote",
    title: "Referral Request",
    description: "Ask a contact to refer you for a role.",
    icon: "UsersThree",
  },
  {
    id: "networking",
    category: "Remote",
    title: "Networking Email",
    description: "Introduce yourself to industry professionals.",
    icon: "Handshake",
  },
];

export const templateCategories = [
  "All",
  "Internship",
  "Graduate Trainee",
  "Entry-Level",
  "Experienced",
  "Remote",
  "Government",
  "NGO",
  "Freelance",
];

export const tones = [
  "Professional",
  "Formal",
  "Friendly",
  "Respectful",
  "Confident",
  "Enthusiastic",
  "Concise",
];

export const features = [
  {
    icon: "Sparkle",
    title: "Professional Email Generator",
    description: "Instantly produce polished emails tailored to your role and story.",
  },
  {
    icon: "FileText",
    title: "12+ Ready Templates",
    description: "From internships to salary negotiations — the right template for every moment.",
  },
  {
    icon: "TextAa",
    title: "Subject Line Suggestions",
    description: "Get subject lines that get opened, every single time.",
  },
  {
    icon: "Waveform",
    title: "Tone Control",
    description: "Choose from 7 tones to match the recipient and your voice.",
  },
  {
    icon: "Eye",
    title: "Live Email Preview",
    description: "See exactly what recruiters will see before you hit send.",
  },
  {
    icon: "DownloadSimple",
    title: "Copy & Download",
    description: "Export to PDF, DOCX, or TXT — or copy in a single click.",
  },
];

export const testimonials = [
  {
    name: "Amaka O.",
    role: "Product Designer",
    quote: "MailCraft turned my scattered thoughts into an email that landed me three interviews.",
    avatar: "AO",
  },
  {
    name: "David K.",
    role: "Software Engineer",
    quote:
      "I stopped copying templates off Google. Everything feels personal — and it takes 2 minutes.",
    avatar: "DK",
  },
  {
    name: "Zara M.",
    role: "Marketing Analyst",
    quote: "The tone selector alone is worth it. I finally sound like myself, just polished.",
    avatar: "ZM",
  },
  {
    name: "Tunde A.",
    role: "NYSC Corper",
    quote: "Applied to 12 companies in one evening. Got 4 replies within a week.",
    avatar: "TA",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: 0,
    tagline: "Get started, no card required.",
    features: [
      "Basic templates",
      "5 generations / month",
      "Copy to clipboard",
      "Community support",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: 12,
    tagline: "Everything you need to land the role.",
    features: [
      "Unlimited generations",
      "All premium templates",
      "PDF / DOCX / TXT export",
      "Subject line suggestions",
      "Priority support",
    ],
    cta: "Go Pro",
    popular: true,
  },
  {
    name: "Team",
    price: 39,
    tagline: "For career coaches & agencies.",
    features: [
      "Shared workspace",
      "Team templates",
      "Team analytics",
      "5 seats included",
      "Dedicated support",
    ],
    cta: "Get Team",
    popular: false,
  },
];

export const faqs = [
  {
    q: "Is MailCraft Jobs free to use?",
    a: "Yes. We offer a generous free plan with basic templates and up to 5 generations per month.",
  },
  {
    q: "Do I need to sign up to use it?",
    a: "You can preview templates without an account, but generating and saving emails requires a free account.",
  },
  {
    q: "Can I download the emails I create?",
    a: "Absolutely. Every email can be copied to clipboard or downloaded as PDF, DOCX, or TXT.",
  },
  {
    q: "How is my data handled?",
    a: "This is a frontend demonstration and all data is stored locally in your browser. Nothing is sent to a server.",
  },
  {
    q: "Which tones can I choose from?",
    a: "Professional, Formal, Friendly, Respectful, Confident, Enthusiastic, and Concise.",
  },
  {
    q: "Can I edit the generated email?",
    a: "Yes — you can tweak every generated email in the live preview panel before copying.",
  },
];

export const trustedLogos = [
  "Google",
  "Meta",
  "Stripe",
  "Notion",
  "Linear",
  "Vercel",
  "Figma",
  "Airbnb",
];

export const recentEmails = [
  {
    id: 1,
    subject: "Application for Product Designer — Amaka Okafor",
    company: "Notion",
    template: "Job Application",
    date: "2 hours ago",
    tone: "Professional",
  },
  {
    id: 2,
    subject: "Following up on my application",
    company: "Stripe",
    template: "Follow-up",
    date: "Yesterday",
    tone: "Respectful",
  },
  {
    id: 3,
    subject: "Thank you for the interview opportunity",
    company: "Figma",
    template: "Thank You",
    date: "2 days ago",
    tone: "Enthusiastic",
  },
  {
    id: 4,
    subject: "Internship Application — Frontend Engineering",
    company: "Vercel",
    template: "Internship",
    date: "3 days ago",
    tone: "Formal",
  },
  {
    id: 5,
    subject: "Accepting your kind offer",
    company: "Linear",
    template: "Offer Acceptance",
    date: "5 days ago",
    tone: "Confident",
  },
  {
    id: 6,
    subject: "Interview reschedule request",
    company: "Airbnb",
    template: "Interview Reschedule",
    date: "1 week ago",
    tone: "Respectful",
  },
];

export const weeklyActivity = [
  { day: "Mon", emails: 4 },
  { day: "Tue", emails: 7 },
  { day: "Wed", emails: 3 },
  { day: "Thu", emails: 9 },
  { day: "Fri", emails: 12 },
  { day: "Sat", emails: 5 },
  { day: "Sun", emails: 2 },
];

export const monthlyActivity = [
  { month: "Jan", emails: 22 },
  { month: "Feb", emails: 34 },
  { month: "Mar", emails: 41 },
  { month: "Apr", emails: 28 },
  { month: "May", emails: 55 },
  { month: "Jun", emails: 63 },
  { month: "Jul", emails: 47 },
  { month: "Aug", emails: 71 },
];

export const templateUsage = [
  { name: "Job Application", value: 34 },
  { name: "Follow-up", value: 22 },
  { name: "Thank You", value: 18 },
  { name: "Internship", value: 14 },
  { name: "Others", value: 12 },
];

export function generateEmail(input: {
  position: string;
  company: string;
  hiringManager?: string;
  name: string;
  experience?: string;
  skills?: string;
  education?: string;
  purpose?: string;
  tone?: string;
  notes?: string;
}) {
  const greeting = input.hiringManager ? `Dear ${input.hiringManager},` : `Dear Hiring Manager,`;
  const tone = input.tone || "Professional";
  const subject = `Application for ${input.position || "the role"} — ${input.name || "Applicant"}`;
  const body = `${greeting}

I hope this message finds you well. My name is ${input.name || "[Your Name]"}, and I am writing to express my strong interest in the ${input.position || "[Position]"} role at ${input.company || "[Company]"}.

${input.experience ? `With ${input.experience}, I have developed a track record of delivering meaningful outcomes and thriving in collaborative environments.` : "I bring a genuine passion for the work your team is doing and a strong desire to contribute meaningfully from day one."} ${input.skills ? `My core strengths include ${input.skills}, which I believe align closely with what your team is looking for.` : ""}

${input.education ? `Academically, I hold ${input.education}, which has equipped me with a solid foundation to hit the ground running.` : ""}

${input.notes ? input.notes : `I would welcome the opportunity to discuss how my background can contribute to ${input.company || "your team"}'s continued success. I have attached my resume for your review and would be grateful for the chance to connect.`}

Thank you for your time and consideration. I look forward to hearing from you.

Warm regards,
${input.name || "[Your Name]"}`;

  return { subject, body, tone };
}
