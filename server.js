const express  = require("express")
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const connectDB = require("./database/connection.js");

const app = express();
dotenv.config()
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 9000
connectDB()
app.get("/" , (req , res)=>{
    res.json({message:"congratulation bhai! aapki aap chal rahi hai "})
})

app.use('/api/enquiry' ,require('./routes/enquiryFormRoute.js') )
app.use('/api/home' ,require('./routes/homePageRoute.js') )
app.use('/api/admin' ,require('./routes/adminRoute.js') )
app.listen(PORT , ()=>{
    console.log(`app listen on prot http://localhost:${PORT}`)
})
