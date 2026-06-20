const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect(
"mongodb://127.0.0.1:27017/jeevanaraksha"
);

const Emergency=require("./models/Emergency");

app.post("/api/emergency",async(req,res)=>{

const emergency=new Emergency(req.body);

await emergency.save();

res.json({
message:"Emergency Saved"
});

});

app.listen(5000,()=>{
console.log("Server Running");
});