const mongoose=require("mongoose");

const emergencySchema=
new mongoose.Schema({

type:String,
status:String,
createdAt:{
type:Date,
default:Date.now
}

});

module.exports=
mongoose.model(
"Emergency",
emergencySchema
);