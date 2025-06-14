import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required:[true,'User Name is required'],
        trim : true,
        minLength : 2,
        maxLength : 58,
    },
    email:{
        type: String,
        required:[true,'User Email is required'],
        trim : true,
        locwercase : true,
        unique : true,
        match : [/\S+@\S+\.\S+/,'please fill a valid']
    },
    password:{
        type : String,
        required : true,
        minLength : 6,
    }

},{timestamps:true});

const User = mongoose.model('User',userSchema);

export default User;