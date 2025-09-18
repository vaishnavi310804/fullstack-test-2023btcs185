import test from "../models/testModel.js";
import sender from "../services/sendemail.js";

const createData=async(req , res)=>{
    try{
        const {name,email,phone,message}=req.body;
        const data = await test.create({name,email,phone,message});
        await sender(data)
        res.status(201).json({message:"created",data}) 
    }catch(err){
        console.log(err.message)
        res.status(500).json({message:err.message})
    }
}

export{createData}; 