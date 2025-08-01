import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required:[true,'First Name is required'],
        trim : true,
        minLength : 1,
        maxLength : 58,
    },
    lastName:{
        type: String,
        required:[true,'Last Name is required'],
        trim : true,
        minLength : 1,
        maxLength : 58,
    },
    email:{
        type: String,
        required:[true,'Email is required'],
        trim : true,
        locwercase : true,
        unique : true,
        match : [/\S+@\S+\.\S+/,'please fill a valid']
    },
    password:{
        type : String,
        required : [true,'Password is required'],
        minLength : 6,
    }

},{timestamps:true});

const User = mongoose.model('User',userSchema);

export default User;