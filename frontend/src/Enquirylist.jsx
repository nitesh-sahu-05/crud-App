import React, { useEffect } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const Enquirylist = ({data,EnquiryList,setFormData}) => {
  let deleteRow = (delid)=>{
    axios.delete(`http://localhost:3000/api/website/enquiry/delete/${delid}`)
    .then(()=>{
      toast.success("Enquiry Deleted Successfully")
      EnquiryList()
    })
  }

  let editRow = (editid)=>{
    axios.get(`http://localhost:3000/api/website/enquiry/single/${editid}`)
    .then((res)=>{
      let data = res.data;
      setFormData(data.enquiry)
      
    })
  }

  return (
    <>
    
     <div>
      <ToastContainer />
          <h2 className="text-[20px] font-bold text-center">Enquiry List</h2>
            <div className="overflow-x-auto p-6">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>SR No.</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Email</TableHeadCell>
            <TableHeadCell>Phone</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>

            <TableHeadCell>
              <span className="sr-only">Edit</span>
            </TableHeadCell>
            <TableHeadCell>
              <span className="sr-only">Delete</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {
            data.length>=1 ? data.map((item, index)=>{
              return (
                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800" key={index}>
                  <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                    {index + 1}
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.message}</TableCell>

                  <TableCell>
                    <a onClick={()=>editRow(item._id)} href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                      Edit
                    </a>
                  </TableCell>
                  <TableCell>
                    <a onClick={()=>deleteRow(item._id)} href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                      Delete
                    </a>
                  </TableCell>
                </TableRow>
              )
              
            })
            :
            <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <TableCell colSpan={6} className="text-center py-4">
                No enquiries found
              </TableCell>
            </TableRow>
          }
        </TableBody>
      </Table>
    </div>
        </div>
    </>
  )
}

export default Enquirylist
