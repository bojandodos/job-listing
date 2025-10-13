import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters"),
  location: z.string().min(1, "Location must be defined"),
  about: z
    .string()
    .min(10, "Please provide some information about your company"),
  logo: z.string().min(1, "Please upload a logo"),
  website: z.url({ message: "Please enter a valid URL" }),
  xAccount: z.string().optional(),
});

export const jobSeekerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 char"),
  about: z.string().min(10, "Please provide information about you"),
  resume: z.string().min(1, "Please upload your resume"),
});

export const jobSchema = z.object({
  jobTitle: z.string().min(2, "Company name must be at least 2 characters"),
  employmentType: z.string().min(1, "Select Employment Type"),
  location: z.string().min(1, "Location must be defined"),
  salaryFrom: z.number().min(1, "Salary form is required"),
  salaryTo: z.number().min(1, "Salary form is required"),
  jobDescription: z
    .string()
    .min(10, "Please provide some information about your company"),
  listingDuration: z.number().min(1, "Duration is required"),
  benefits: z.array(z.string()).min(1, "Select at least one benefit"),

  companyName: z.string().min(2, "Add a company name"),
  companyLocation: z.string().min(1, "Location must be defined"),
  companyAbout: z
    .string()
    .min(10, "Please provide some information about your company"),
  companyLogo: z.string().min(1, "Logo must be defined"),
  companyWebsite: z.string().min(1, "Website is required"),
  companyXAccount: z.string().optional(),
});
