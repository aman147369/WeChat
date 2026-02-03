const express=require("express")
const app=express()
const mongoose=require("mongoose")
const path=require("path")
const Chat=require("./models/chat.js")
const methodOverride=require("method-override")

app.set("views", path.join(__dirname,"views"))
app.set("view engine","ejs")
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))


main().then((res)=>{
    console.log("connection successful")
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

// let chat1=new Chat({
//     from:"neha",
//     to:"priya",
//     msg:"send me your exam sheets",
//     created_at: new Date()

// })

// chat1.save().then((res)=>{
//     console.log(res)
// }).catch(err=>{
//     console.log(err)
// })

//getting all chats
//here we are waiting for all the chat to get here
app.get("/chats",async (req,res)=>{

    let chats=await Chat.find();
    //console.log(chats)
    res.render("index.ejs", {chats})

})

//form for creating new chat
app.get("/chats/new", (req,res)=>{
    res.render("new.ejs")
})

//receiving data from from and saving in db
app.post("/chats", (req,res)=>{
    let chat = req.body
    //console.log(chat)
    let newChat=new Chat({
        from: chat.from,
        to: chat.to,
        msg: chat.msg,
        created_at: new Date()
    })
    newChat.save().then((res)=>{
        console.log("chat saved")
    }).catch(err=>{
        console.log(err)
    })
    res.redirect("/chats")
})

//edit message 
app.get("/chats/:id/edit", async(req,res)=>{
    let {id}=req.params
    //console.log(id)
    let chat=await Chat.findById(id)     //searching is a async function so we have to use await
    //console.log(chat)
    res.render("edit.ejs", {chat})

})


//saving the new message
app.put("/chats/:id", async (req,res)=>{
    let {id}=req.params;
    let {msg : newMsg}=req.body;
    let updatedChat= await Chat.findByIdAndUpdate(id, {msg: newMsg, edited_at: new Date()}, {new:true, runValidators:true});
    res.redirect("/chats")
    console.log(updatedChat)
})

//delete a chat
app.delete("/chats/:id", async (req,res)=>{
    let {id}=req.params
    let delChat= await Chat.findByIdAndDelete(id)
    console.log(delChat)
    res.redirect("/chats")
})

app.get("/",(req,res)=>{
    res.send("Home page")
})

app.listen(8080,()=>{
    console.log("app listening on port 8080")
})