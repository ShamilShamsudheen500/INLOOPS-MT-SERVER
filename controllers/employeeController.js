const employees = require('../models/employeeModel')

//Add Employee
exports.addEmployeeController=async(req,res)=>{
    console.log("inside addEmployeeController");
    const{ name,email,department,salary,status}=req.body
   try{
    const existingEmployee=await employees.findOne({email})
    if(existingEmployee){
       return res.status(401).json("Employee already exist")
    }
    else{
        const newEmployee=new employees({
            name,
            email,
            department,
            salary,
            status
        })
        await newEmployee.save()
        res.status(200).json(newEmployee)
    }

   }
   catch(error){
    res.status(401).json(error)
   }
    
}

// Fetch Employee By ID
exports.getEmployeeByIdController = async (req, res) => {
  try {
    const employeeid = await employees.findById(req.params.id);

    if (!employeeid) {
      return res.status(401).json({
        message: "Employee not found",
      });
    }

    res.status(200).json(employeeid);
  } catch (error) {
    res.status(500).json(error);
  }
};

//Fetch all active employees
exports.allActiveEmployeesController=async (req,res)=>{
    console.log("Inside allActiveEmployeesController");
    try {
        const allActiveEmployees = await employees.find({
            status: "ACTIVE",
        })
        res.status(200).json(allActiveEmployees)
        
    } catch (error) {
        res.status(401).json(error)
    }
    
}


//Update Employe
// exports.updateEmployeeController = async(req,res)=>{
//     console.log("Inside updateEmployeeController");
//     const {id}=req.params
//     const {name, email, department, salary, status} =req.body
//     try {
        
//     const updateEmployee = await this.editEmployeeController.findByIdAndUpdate({_id:id},{
//       name, email, department, salary, status },{new:true})
//     await updateEmployee.save()
//     res.status(200).json(updateEmployee)
// } catch (error) {
//     res.status(401).json(error)
    
// }
    
// }
exports.updateEmployeeController = async (req, res) => {
  try {

    const { name, email, department, salary } = req.body;

    // check employee exists
    const employeecheck = await employees.findById(req.params.id);

    if (!employeecheck) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // email uniqueness check
    if (email) {

      const existingEmail = await employees.findOne({
        email: email,
        _id: { $ne: req.params.id }
      });

      if (existingEmail) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }
    }

    // update employee
    const updatedEmployee= await employees.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        department,
        salary
      },
      {
        new: true,
        //runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      employeecheck: updatedEmployee
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
//Delete Employee
// exports.deleteEmployeeController=async (req,res)=>{
//     console.log("Inside deleteEmployeeController");
//     const {id}= req.params 
//     try {
//         const deleteEmployee=await employees.findByIdAndDelete({_id:id})
//         res.status(200).json(deleteEmployee)
//     } catch (error) {
//         res.status(401).json(error)
//     }
    
// }

exports.deleteEmployeeController = async (req, res) => {
  try {
    const deleteemployee = await employees.findById(req.params.id);

    if (!deleteemployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    deleteemployee.status = "INACTIVE";

    await deleteemployee.save();

    res.status(200).json({
      success: true,
      message: "Employee marked as INACTIVE",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
