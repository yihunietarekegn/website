import { z } from "zod";

const organizationTypes = [
  "Government",
  "Private Company",
  "Wholesale",
  "NGO",
  "Other"
];

const categories = [
  "Agricultural Products",
  "Industrial Plant"
];

export const orderStatusSchema = z.object({
  status: z.enum(["new", "reviewing", "responded", "closed"])
});

export const orderRequestSchema = z.object({
  organizationName: z.string().trim().min(1).max(200),
  contactPersonName: z.string().trim().min(1).max(160),
  organizationType: z.enum(organizationTypes).or(z.literal("")).optional().default(""),
  emailAddress: z.email().max(254),
  phoneNumber: z.string()
    .trim()
    .min(5)
    .max(32)
    .regex(/^[+()\d.\-\s]+$/),
  category: z.enum(categories),
  productsAndQuantity: z.string().trim().min(1).max(5000),
  deliveryLocationTimeline: z.string().trim().max(1000).optional().default(""),
  additionalNotes: z.string().trim().max(5000).optional().default("")
});