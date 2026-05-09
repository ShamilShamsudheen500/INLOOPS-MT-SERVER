const mongoose=require('mongoose')

const employeeSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    department:{
        type:String,
        required:true,
    },
    salary:{
        type:Number,
        required:true
    },
    status:{
        type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    }
     
})

const employees=mongoose.model("employees",employeeSchema)
module.exports=employees