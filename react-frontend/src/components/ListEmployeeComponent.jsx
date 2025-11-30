import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import EmployeeService from '../services/EmployeeService';

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([])

    useEffect(() => {

        getAllEmployees();
    }, [])

    const getAllEmployees = () => {
        EmployeeService.getAllEmployees().then((response) => {
            setEmployees(response.data)
            console.log(response.data);
        }).catch(error => {
            console.log(error);
        })
    }

    const deleteEmployee = (employeeId) => {
        EmployeeService.deleteEmployee(employeeId).then((response) => {
            getAllEmployees();
        }).catch(error => {
            console.log(error);
        })
    }

    return (
        <div className="container">
            <h2 className="text-center"> List Signal </h2>
            <Link to="/add-employee" className="btn btn-primary mb-2" > Add Signal </Link>
            <table className="table table-bordered table-striped">
                <thead>
                    
                    <th> Signal Name </th>
                    <th> Bit Length </th>
                    <th> Byte Order</th>
                    <th> PDU Name </th>
                    <th> Frame Name </th>
                    <th> Tx ECU </th>
                    <th> Rx ECU </th>
                </thead>
                <tbody>
                    {
                        employees.map(
                            employee =>
                                <tr key={employee.id}>
                                   
                                    <td> {employee.signalName} </td>
                                    <td>{employee.bitLength}</td>
                                    <td>{employee.byteOrder}</td>
                                     <td>{employee.pduName}</td>
                                      <td>{employee.fname}</td>
                                       <td>{employee.txEcu}</td>
                                       <td>{employee.rxEcu}</td>
                                    <td>
                                        <Link className="btn btn-info" to={`/edit-employee/${employee.id}`} >Update</Link>
                                        <button className="btn btn-danger" onClick={() => deleteEmployee(employee.id)}
                                            style={{ marginLeft: "10px" }}>Delete</button>
                                    </td>
                                </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ListEmployeeComponent;