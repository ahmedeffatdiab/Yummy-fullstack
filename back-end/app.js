const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
require("dotenv").config();
const UserRouter=require("./Routes/userRoute");
const offerRouter=require("./Routes/offerRoute");
const app = express();

const connectDB = async () => {
  const MONGO_URI = `mongodb+srv://${process.env.User_name}:${process.env.Password}@developing.qrlutdv.mongodb.net/Yummy?retryWrites=true&w=majority`;

  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1); 
  }
};

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,token');
  next();
});
app.get("/api",(req,res,next)=>{
  res.json({message:" 🚀 project is run well! "})
})
app.use("/api/user",UserRouter);
app.use("/api/offer",offerRouter);


const startServer = async () => {
  await connectDB();
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
}
startServer();