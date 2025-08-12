// plugins/ajv.ts
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import addErrors from 'ajv-errors'; // For custom error messages in schema
import { defineNuxtPlugin } from '#app';
// ... rest of the code

export default defineNuxtPlugin(() => {
  const ajv = new Ajv({
    allErrors: true, // Show all errors, not just the first one
    coerceTypes: true, // Coerce types (e.g., "5" to 5) if schema allows
    messages: true, // Include error messages in validation result
  });

  addFormats(ajv); // Add common formats like 'email', 'date-time' etc.
  addErrors(ajv, { keepErrors: false }); // Add custom error messages support

  return {
    provide: {
      ajv // Make the ajv instance available as $ajv
    }
  };
});