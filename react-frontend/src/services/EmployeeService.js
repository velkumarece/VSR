import axios from 'axios';

const EMPLOYEE_API_BASE_URL = "http://localhost:8080/api/employees";

const api = axios.create({
  baseURL: EMPLOYEE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  }
});

export const EmployeeService = {
  getAllEmployees: () => api.get(EMPLOYEE_API_BASE_URL),
  getEmployeeById: (employeeId) => api.get(EMPLOYEE_API_BASE_URL + '/' + employeeId),
  createEmployee: (employee) => api.post(EMPLOYEE_API_BASE_URL, employee),
  updateEmployee: (employeeId, employee) => api.put(EMPLOYEE_API_BASE_URL + '/' +employeeId, employee),
  deleteEmployee: (employeeId) => api.delete(EMPLOYEE_API_BASE_URL + '/' + employeeId)
};



export default EmployeeService;
