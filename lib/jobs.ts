export type EmploymentType = "Full-time" | "Part-time" | "Temporary" | "Permanent";
export type Sector = "Industrial & Manufacturing" | "Logistics & Distribution" | "Hospitality & Services" | "Administrative & Commercial";

export interface Job {
  id: string;
  title: string;
  location: string;
  sector: Sector;
  employmentType: EmploymentType;
  experience: string;
  description: string;
  requirements: string[];
}

// Replace this local source with a CMS or API fetch when live vacancies are available.
export const jobs: Job[] = [
  {
    id: "manufacturing-machine-operator",
    title: "Machine Operator",
    location: "Trofa, Porto",
    sector: "Industrial & Manufacturing",
    employmentType: "Full-time",
    experience: "1+ year in a manufacturing environment",
    description: "Support safe, efficient production by operating and monitoring machinery on a modern manufacturing line.",
    requirements: ["Experience operating industrial machinery", "Commitment to safety and quality procedures", "Availability for shift work"],
  },
  {
    id: "quality-control-assistant",
    title: "Quality Control Assistant",
    location: "Vila Nova de Famalicão, Braga",
    sector: "Industrial & Manufacturing",
    employmentType: "Temporary",
    experience: "Previous quality control experience preferred",
    description: "Assist the quality team with product checks, documentation, and keeping production standards consistent.",
    requirements: ["Attention to detail", "Basic production documentation skills", "Immediate availability preferred"],
  },
  {
    id: "forklift-operator",
    title: "Forklift Operator",
    location: "Maia, Porto",
    sector: "Logistics & Distribution",
    employmentType: "Permanent",
    experience: "1+ year warehouse or logistics experience",
    description: "Move, receive, and organise stock in a fast-paced logistics operation supporting regional distribution.",
    requirements: ["Valid forklift driving licence", "Warehouse safety awareness", "Reliable shift availability"],
  },
  {
    id: "housekeeping-assistant",
    title: "Housekeeping Assistant",
    location: "Porto",
    sector: "Hospitality & Services",
    employmentType: "Part-time",
    experience: "Hospitality experience is an advantage",
    description: "Help maintain welcoming, high-standard guest spaces within a respected hospitality environment.",
    requirements: ["Strong attention to cleanliness", "Professional and dependable approach", "Weekend availability"],
  },
  {
    id: "customer-support-specialist",
    title: "Customer Support Specialist",
    location: "Braga",
    sector: "Administrative & Commercial",
    employmentType: "Full-time",
    experience: "1+ year customer support or administration experience",
    description: "Provide clear, friendly support to customers while maintaining accurate records and coordinating internal requests.",
    requirements: ["Portuguese and English communication skills", "Comfort using office software", "Customer-focused mindset"],
  },
  {
    id: "office-administrator",
    title: "Office Administrator",
    location: "Trofa, Porto",
    sector: "Administrative & Commercial",
    employmentType: "Permanent",
    experience: "2+ years in an administrative role",
    description: "Keep daily office operations running smoothly through administration, coordination, and document management.",
    requirements: ["Organisational and time-management skills", "Professional written communication", "Experience with Microsoft Office"],
  },
];
