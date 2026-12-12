import { z } from 'zod';
import {
  ENTREPRENEUR_STATUSES,
  IDEA_STAGES,
  INDUSTRY_CATEGORIES,
  LOOKING_FOR_OPTIONS,
} from '../types/submission.ts';

const phoneRegex = /^(?:\+?91[\s-]?)?[6-9]\d{9}$|^\+?[1-9]\d{7,14}$/;

export const submissionFormSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Full name cannot exceed 100 characters.'),
  age: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const parsed = Number(val);
        return Number.isInteger(parsed) && parsed >= 13 && parsed <= 100;
      },
      { message: 'Age must be a whole number between 13 and 100.' }
    ),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address.')
    .max(160, 'Email address is too long.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required.')
    .transform((val) => val.replace(/[\s()-]/g, ''))
    .refine((val) => phoneRegex.test(val), {
      message: 'Please enter a valid 10-digit Indian mobile number or international phone number.',
    }),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter your city or town.')
    .max(100, 'Location cannot exceed 100 characters.'),
  instagram_username: z
    .string()
    .trim()
    .max(60, 'Instagram username is too long.')
    .optional(),
  entrepreneur_status: z.enum(ENTREPRENEUR_STATUSES, {
    message: 'Please select your current entrepreneurial status.',
  }),
  business_name: z
    .string()
    .trim()
    .max(120, 'Business or startup name cannot exceed 120 characters.')
    .optional(),
  industry: z.enum(INDUSTRY_CATEGORIES, {
    message: 'Please select an industry category.',
  }),
  business_idea: z
    .string()
    .trim()
    .min(20, 'Please describe your business idea in at least 20 characters.')
    .max(2500, 'Business idea description cannot exceed 2500 characters.'),
  problem_solved: z
    .string()
    .trim()
    .min(12, 'Please explain what problem your idea solves (at least 12 characters).')
    .max(1500, 'Problem statement cannot exceed 1500 characters.'),
  idea_stage: z.enum(IDEA_STAGES, {
    message: 'Please select the current stage of your idea.',
  }),
  looking_for: z
    .array(z.enum(LOOKING_FOR_OPTIONS))
    .min(1, 'Please select at least one thing you are looking for from the community.'),
  additional_information: z
    .string()
    .trim()
    .max(1200, 'Additional information cannot exceed 1200 characters.')
    .optional(),
  consent_confirmed: z.boolean().refine((val) => val === true, {
    message: 'Please confirm that your information is accurate and agree to be contacted by EEC.',
  }),
});

export type SubmissionFormValues = z.infer<typeof submissionFormSchema>;
