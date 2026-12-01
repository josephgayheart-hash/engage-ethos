import { z } from 'npm:zod@3.23.8';

export const BodySchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(8).max(128),
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  institutionName: z.string().trim().max(200).optional(),
  title: z.string().max(150).optional().nullable(),
  department: z.string().max(150).optional().nullable(),
  phone: z.string().max(40).optional().nullable(),
  referralSource: z.string().max(60).optional().nullable(),
}).transform((body) => ({
  ...body,
  institutionName: body.institutionName || `${body.firstName} ${body.lastName}'s Workspace`,
}));