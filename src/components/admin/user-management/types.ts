export type EmployeeRole = 'owner' | 'store_manager' | 'staff';

export type Employee = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: EmployeeRole;
};

export type EmployeeFormValues = Omit<Employee, 'id'>;

export const ROLE_OPTIONS: { value: EmployeeRole; label: string }[] = [
  { value: 'owner', label: 'Owner' },
  { value: 'store_manager', label: 'Store Manager' },
  { value: 'staff', label: 'Staff' },
];

export const emptyEmployeeForm = (): EmployeeFormValues => ({
  name: '',
  email: '',
  phone: '',
  role: 'staff',
});

export const roleLabel = (role: EmployeeRole) =>
  ROLE_OPTIONS.find((option) => option.value === role)?.label ?? role;
