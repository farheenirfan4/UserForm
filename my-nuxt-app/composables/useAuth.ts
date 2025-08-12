import { ref } from "vue";

export const useAuth = () => {
  // Simulate a logged-in user with a role
  const user = ref({ role: 'admin' }); // or 'moderator', 'user', etc.
  return {
    user,
    hasRole: (role: string) => user.value.role === role,
  };
};