// schemas/contactFormSchema.ts
import type { JSONSchemaType } from 'ajv';

interface ContactForm {
  fullName: string;
  email: string;
  subject: 'General Inquiry' | 'Technical Support' | 'Billing Question' | 'Feedback' | null;
  message: string;
  agreeToTerms: boolean;
}

const contactFormSchema: JSONSchemaType<ContactForm> = {
  type: 'object',
  properties: {
    fullName: { type: 'string', minLength: 3, maxLength: 50, errorMessage: 'Full Name must be between 3 and 50 characters.' },
    email: { type: 'string', format: 'email', errorMessage: 'Invalid email address.' },
    subject: {
      type: ['string', 'null'], // Allow string or null
      enum: ['General Inquiry', 'Technical Support', 'Billing Question', 'Feedback', null], // Include null in enum
      errorMessage: 'Please select a valid subject.',
    },
    message: { type: 'string', minLength: 10, errorMessage: 'Message must be at least 10 characters.' },
    agreeToTerms: { type: 'boolean', const: true, errorMessage: 'You must agree to the terms and conditions.' }, // `const: true` ensures it must be exactly true
  },
  required: ['fullName', 'email', 'subject', 'message', 'agreeToTerms'],
  additionalProperties: false,
} as JSONSchemaType<ContactForm>; // Add type assertion to bypass TypeScript strictness if needed (as discussed previously)

export { contactFormSchema, type ContactForm };