import { validateUser } from '../schemas/userSchema';
import { roleFieldMap } from '../utils/roleFieldMap'

export function useValidator(data: any) {
  const isValid = validateUser(data);
  return {
    valid: isValid,
    errors: validateUser.errors || [],
  };
};

export function useValidatorForRole(data: any, role: keyof typeof roleFieldMap) {
  const filteredData = Object.fromEntries(
    Object.entries(data).filter(([key]) => roleFieldMap[role].includes(key))
  )
  const valid = validateUser(filteredData)
  return { valid, errors: validateUser.errors }
}
