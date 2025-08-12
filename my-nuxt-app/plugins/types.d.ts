// types/nuxt.d.ts or plugins/types.d.ts
import type Ajv from 'ajv'; // Import the Ajv type

declare module '#app' {
  interface NuxtApp {
    $ajv: Ajv; // Declare that $ajv property exists and is of type Ajv
  }
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $ajv: Ajv; // Also declare it for component options API users (optional for setup script)
  }
}

// If you're using `process.client` or `process.server` and getting unknown errors
// declare global {
//   namespace NodeJS {
//     interface Process {
//       client: boolean;
//       server: boolean;
//     }
//   }
// }