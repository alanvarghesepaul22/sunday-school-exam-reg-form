import { z } from 'zod';

// Base schema for Class X
export const FormXSchema = z.object({
  studentName: z.string().min(1, 'Student name is required.'),
  dob: z.date({ message: 'Date of birth is required.' }),
  gender: z.enum(['MALE', 'FEMALE'], { message: 'Please select a gender.' }),
  houseName: z.string().min(1, 'House name or flat name is required.'),
  place: z.string().min(1, 'Place is required.'),
  totalMarksHalfYearly: z.number({ message: 'Total marks is required.' }).positive('Total marks must be a positive number.'),
  secularClass: z.string({ message: 'Secular class is required.' }).min(1, 'Secular class is required.'),
  status: z.enum(['REGULAR', 'PRIVATE'], { message: 'Please select a status.' }),
  previousExamRegisterNumber: z.string().optional(),
  previousExamYear: z.number().optional(),
  email: z.string().email('Please enter a valid email address.'),
  mobileNumber: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit mobile number.'),
});

// Schema for Class XI (extends Class X, removes status, adds regNoClassX and yearPassingClassX)
export const FormXISchema = FormXSchema.omit({ status: true }).extend({
  regNoClassX: z.string().min(1, 'Registration number of Class X is required.'),
  yearPassingClassX: z.number({ message: 'Year of passing Class X is required.' }),
});

// Schema for Class XII (extends Class XI, adds regNoClassXI and yearAppearingClassXI)
export const FormXIISchema = FormXISchema.extend({
  regNoClassXI: z.string().min(1, 'Registration number of Class XI is required.'),
  yearAppearingClassXI: z.number({ message: 'Year of appearing for Class XI is required.' }),
});

// Type definitions
export type FormXData = z.infer<typeof FormXSchema>;
export type FormXIData = z.infer<typeof FormXISchema>;
export type FormXIIData = z.infer<typeof FormXIISchema>;