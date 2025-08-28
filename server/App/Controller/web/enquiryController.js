const enquiryModel = require("../../Model/enquiry.model");

//Enquiry Insert
let enquiryInsert = (req,res)=>{
    let {name,email,message,phone} = req.body;
    let enquiry = new enquiryModel({
        name: name,
        email: email,
        message: message,
        phone: phone
    });
    enquiry.save().then(()=>{
        res.send({status:1, message:"Enquiry inserted successfully"});
    }).catch(err=>{
        res.send({status:0, message:"Error inserting enquiry"});
    });
}

//enquiry List
let enquiryList = async(req,res)=>{
    try {
        let enquiries = await enquiryModel.find();
        res.send({status:1, enquiryList:enquiries});
    } catch (err) {
        res.send({status:0, message:"Error fetching enquiries"});
    }
}

//Delete Enquiry
let enquiryDelete = async (req, res) => {
    try {
        let enquiryId = req.params.id;
        await enquiryModel.deleteOne({ _id: enquiryId });
        res.send({ status: 1, message: "Enquiry deleted successfully" });
    } catch (err) {
        res.send({ status: 0, message: "Error deleting enquiry" });
    }
}

//single data
let enquirySingleRow = async (req,res)=>{
    let enquiryId = req.params.id;
    try {
        let enquiry = await enquiryModel.findById({_id:enquiryId});
        res.send({ status: 1, enquiry: enquiry });
    } catch (err) {
        res.send({ status: 0, message: "Error fetching enquiry" });
    }
}

//Update Enquiry
let enquiryUpdate = async (req, res) => {
    try {
        let enquiryId = req.params.id;
        let { name, email, message, phone } = req.body;
        await enquiryModel.updateOne({ _id: enquiryId }, {
            name: name,
            email: email,
            message: message,
            phone: phone
        });
        res.send({ status: 1, message: "Enquiry updated successfully" });
    } catch (err) {
        res.send({ status: 0, message: "Error updating enquiry" });
    }
}

module.exports = { enquiryInsert, enquiryList, enquiryDelete,enquirySingleRow, enquiryUpdate };