const express = require('express')
const router = new express.Router()

const employeeController = require('../controllers/employeeController')

//add-employee
router.post('/add-employee',employeeController.addEmployeeController)
//fetch emplyee by id
router.get('/:id/getemployeeid',employeeController.getEmployeeByIdController)
//fetch all active employees
router.get('/allactiveemployees',employeeController.allActiveEmployeesController)
//update employee
router.put('/:id/edit-employee',employeeController.updateEmployeeController)
//delete employee
router.delete('/:id/delete-employee',employeeController.deleteEmployeeController)


module.exports = router