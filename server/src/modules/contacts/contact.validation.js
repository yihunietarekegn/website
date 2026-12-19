import { z } from "zod";

export const contactInquirySchema = z.object({
  name: z.string().trim().min(1).max(160),
  organization: z.string().trim().max(200).optional().default(""),
  emailAddress: z.email().max(254),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(1).max(5000)
});

export const contactInquiryStatusSchema = z.object({
  status: z.enum(["new", "in_progress", "resolved"])
});