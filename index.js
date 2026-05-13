const bodyParser = require('body-parser');
const express = require('express');
const app = express();
const env = require('dotenv').config();
const mongoose = require('mongoose');


// the below two lines are used for getting the data from user either in json format that is second line bodyparser.json which goes in req.body or in html form the first line is for that .
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());


app.get('/home', (req , res)=>{
     return res.json({
        "sucess": "we get sucsessfull"
     })
});

app.listen(process.env.PORT, async ()=>{
    console.log("Server started Successfully!");
   try{
  await mongoose.connect(process.env.DB_URL);
  console.log("Successfully connected to database!");
   }
   catch(err){
    console.log("not connected successfully",err);
   }
    
});
