import mongoose from "mongoose";


const authSchema = new mongoose.Schema({
    name :{
        type : String,
        required : true,
    },
    email : {
        type :String,
        required : true,
        unique : true,
        lowercase : true,
        trim : true,
    },
    password: {
    type: String,
        required: function () {
            return this.authProvider === "LOCAL";
        },
    },
    isVerified :{
        type : Boolean,
        default : false,
    },
    googleId : {
        type : String,
        unique : true,
        sparse : true,
    },
    authProvider :{
        type : String,
        enum : ["LOCAL", "GOOGLE"],
        default : "LOCAL",
    },
    refreshToken : {
        type : String,
    },


},{timestamps : true});

const Auth = mongoose.model("Auth" , authSchema);


export default Auth;
