import React, { useEffect, useState } from "react";
import Enquirylist from "./Enquirylist";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";
// import EnquiryForm from "./EnquiryForm";
const Enquiry = () => {
  const [enquiryList, setEnquiryList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id:""
  });

    let saveEnquiry = (e)=>{
        e.preventDefault();
        // let formData = {
        //   name: e.target.name.value,
        //   email: e.target.email.value,
        //   phone: e.target.phone.value,
        //   message: e.target.message.value
        // }
      if (formData._id) {
        axios.put(`http://localhost:3000/api/website/enquiry/update/${formData._id}`, formData)
        .then((res)=>{
          console.log(res.data);
          toast.success("Enquiry updated successfully");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
            _id:""
          });
          EnquiryList()
        })
      }else{
        axios.post("http://localhost:3000/api/website/enquiry/insert", formData)
        .then((res)=>{
          console.log(res.data);
          toast.success("Enquiry submitted successfully");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: ""
          });
          EnquiryList()
        })
      }
    }

    let EnquiryList = ()=>{
      axios.get("http://localhost:3000/api/website/enquiry/list")
      .then((res)=>{
        return res.data
      }).then((finalData)=>{
        if (finalData.status) {
          setEnquiryList(finalData.enquiryList);
        }
      })

    }
    let getData = (e)=>{
      let inputName = e.target.name;
      let inputValue = e.target.value;
      let newFormData = {...formData};
      newFormData[inputName] = inputValue;
      setFormData(newFormData);
    }

    console.log(formData);
    

    useEffect(()=>{
      EnquiryList()
    },[])

  return (
    <>
      <ToastContainer />
      <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>

      <div className="grid grid-cols-[30%_auto] gap-10">
        <form action="" onSubmit={saveEnquiry} className="flex flex-col gap-4 p-6 bg-white shadow  rounded w-full max-w-md">
        
          <h2 className="text-[20px] font-bold text-center">Enquiry Form</h2>
          <label className="font-semibold">
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={getData}
              placeholder="enter your name"
              className="border rounded px-3 py-2 w-full mt-1"
              required
            />
          </label>
          <label className="font-semibold">
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={getData}
              placeholder="enter your email"
              className="border rounded px-3 py-2 w-full mt-1"
              required
            />
          </label>
          <label className="font-semibold">
            Phone:
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={getData}
              placeholder="enter your phone Number"
              className="border rounded px-3 py-2 w-full mt-1"
              required
            />
          </label>
          <label className="font-semibold">
            Message:
            <textarea
              name="message"
              value={formData.message}
              onChange={getData}
              placeholder="enter your message"
              className="border rounded px-3 py-2 w-full mt-1"
              rows={4}
              required
            />
          </label>
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded font-bold hover:bg-blue-700"
          >
            {formData._id ? "Update" : "Submit"}
          </button>
        </form>

      <Enquirylist data={enquiryList} EnquiryList={EnquiryList} setFormData={setFormData} />

      </div>
    </>
  );
};

export default Enquiry;
