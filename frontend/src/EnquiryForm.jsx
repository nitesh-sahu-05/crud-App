import React from 'react'

const EnquiryForm = () => {
  return (
    <>
    <form action="" onSubmit={saveEnquiry} className="flex flex-col gap-4 p-6 bg-white shadow  rounded w-full max-w-md">
          <h2 className="text-[20px] font-bold text-center">Enquiry Form</h2>
          <label className="font-semibold">
            Name:
            <input
              type="text"
              name="name"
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
              placeholder="enter your phone Number"
              className="border rounded px-3 py-2 w-full mt-1"
              required
            />
          </label>
          <label className="font-semibold">
            Message:
            <textarea
              name="message"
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
            Submit
          </button>
        </form>
    </>
  )
}

export default EnquiryForm
