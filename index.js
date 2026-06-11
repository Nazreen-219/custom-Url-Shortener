const URL = require("./models/url");
const {connectToMongoose} = require("./connetion")
const express = require("express");
const urlRoute =  require("./routes/url");

const app = express();

const PORT = 3000;

app.use(express.json());
app.use("/url" , urlRoute);

app.get('/:shortId' , urlRoute);

connectToMongoose("mongodb://localhost:27017/short-url")
.then(()=>{
    console.log("mongoose is connected");
});


app.listen(PORT , ()=>{
  console.log(`hey there from server site ${PORT}`)
})