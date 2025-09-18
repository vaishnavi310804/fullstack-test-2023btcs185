import mongoose from "mongoose";

const testSchema= new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    phone:{
        type:Number,
        require:true
    },
    message:{
        type:String,
        require:true
    }
})

const test =mongoose.model("test",testSchema)
export default test;
