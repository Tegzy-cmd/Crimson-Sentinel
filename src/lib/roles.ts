
import type { UserRole } from './types';

export const checkRole = (currentRole: UserRole, allowedRoles: UserRole[]): boolean => {
  return allowedRoles.includes(currentRole);
};
