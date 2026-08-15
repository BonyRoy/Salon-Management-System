import { roleLabel } from './types';
import type { Employee } from './types';

type EmployeeTableProps = {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
};

const EmployeeTable = ({ employees, onEdit, onDelete }: EmployeeTableProps) => {
  if (employees.length === 0) {
    return (
      <div className="um-empty">
        No employees onboarded yet. Add someone with the form above.
      </div>
    );
  }

  return (
    <div className="um-table-wrap">
      <table className="um-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td data-label="Name">{employee.name}</td>
              <td data-label="Role">
                <span className="um-role-pill">{roleLabel(employee.role)}</span>
              </td>
              <td data-label="Email">{employee.email}</td>
              <td data-label="Phone">{employee.phone}</td>
              <td data-label="Actions">
                <div className="um-row-actions">
                  <button
                    type="button"
                    className="um-action-btn um-action-btn--edit"
                    onClick={() => onEdit(employee)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="um-action-btn um-action-btn--delete"
                    onClick={() => onDelete(employee)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
