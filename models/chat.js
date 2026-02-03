const mongoose=require("mongoose")

const chatSchema=mongoose.Schema({
    from:{
        type: String,
        required:true
    },
    to:{
        type:String,
        required:true
    },
    msg:{
        type:String,
        maxLength:50
    },
    created_at:{
        type:Date,
        required:true
    },
    edited_at:{
        type:Date
    }
})

//model means table name
const Chat=new mongoose.model("Chat",chatSchema)

module.exports=Chat;