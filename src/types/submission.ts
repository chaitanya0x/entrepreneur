export const ENTREPRENEUR_STATUSES = [
  'Aspiring Entrepreneur',
  'Startup Founder',
  'Business Owner',
  'Student Innovator',
  'Freelancer',
  'Other',
] as const;

export const INDUSTRY_CATEGORIES = [
  'Technology',
  'Education',
  'Agriculture',
  'Food & Beverage',
  'Fashion',
  'Healthcare',
  'E-commerce',
  'Manufacturing',
  'Digital Services',
  'Retail',
  'Other',
] as const;

export const IDEA_STAGES = [
  'Just an Idea',
  'Researching',
  'Planning',
  'Building a Prototype',
  'Already Launched',
  'Running Business',
] as const;

export const LOOKING_FOR_OPTIONS = [
  'Networking',
  'Business Partners',
  'Co-founders',
  'Mentorship',
  'Investors',
  'Collaborations',
  'Community Support',
] as const;

export const APPROVAL_STATUSES = ['pending', 'approved', 'rejected'] as const;

export type EntrepreneurStatus = (typeof ENTREPRENEUR_STATUSES)[number];
export type IndustryCategory = (typeof INDUSTRY_CATEGORIES)[number];
export type IdeaStage = (typeof IDEA_STAGES)[number];
export type LookingForOption = (typeof LOOKING_FOR_OPTIONS)[number];
export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number];

export interface EntrepreneurSubmission {
  id: string;
  full_name: string;
  age: number | null;
  email: string;
  phone: string;
  location: string;
  instagram_username: string | null;
  entrepreneur_status: EntrepreneurStatus;
  business_name: string | null;
  industry: IndustryCategory;
  business_idea: string;
  problem_solved: string;
  idea_stage: IdeaStage;
  looking_for: string[];
  additional_information: string | null;
  approval_status: ApprovalStatus;
  created_at: string;
}

export interface PublicIdea {
  id: string;
  full_name: string;
  business_name: string | null;
  industry: IndustryCategory;
  business_idea: string;
  problem_solved: string;
  idea_stage: IdeaStage;
  looking_for: string[];
  location: string;
  created_at: string;
}
