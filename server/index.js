let express = require("express");
let mongoose = require('mongoose');
let cors = require('cors');
const enquiryRoute = require("./App/Routes/web/enquiryRoutes");
require('dotenv').config();
let app = express();
app.use(cors())
app.use(express.json());

//Routes
app.use('/api/website/enquiry', enquiryRoute);


//connect to mongoose
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT || 3000, () => {
        console.log(`Server is running on port ${process.env.PORT || 3000}`);
    });
}).catch(err => {
    console.log("MongoDB connection error:", err);
});