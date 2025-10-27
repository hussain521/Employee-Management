import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { addRecord, updateRecord } from "../store/recordsSlice";
import toast from "react-hot-toast";
function RecordMobile({ isOpen, currentRecord, onClose }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
  });
  useEffect(() => {
    if (currentRecord) {
      setFormData({
        name: currentRecord.name,
        email: currentRecord.email,
        phone: currentRecord.phone || "",
        position: currentRecord.position,
      });
    } else {
      setFormData({ name: "", email: "", phone: "", position: "" });
    }
  }, [currentRecord]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.position
    ) {
      alert("Please fill in all fields");
      return;
    }

    if (currentRecord) {
      dispatch(updateRecord({ id: currentRecord.id, data: formData }));
    } else {
      dispatch(addRecord(formData));
      toast.success("Record added successfully");
    }

    onClose(false);
    setFormData({ name: "", email: "", phone: "", position: "" });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {currentRecord ? "Edit Record" : "Register New Record"}
          </h2>
          <button className="text-gray-400 hover:text-gray-600 transition-all">
            <X size={24} onClick={() => onClose(false)} />
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name   */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter Full Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email  */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Enter Email Address"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="Enter Phone Number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Position */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Position *
            </label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) =>
                setFormData({ ...formData, position: e.target.value })
              }
              placeholder="Enter Position"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </form>
        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={() => onClose(false)}
            className="flex-1 px-4 py-2 border border-gray-300
               text-gray-700 rounded-lg hover:bg-gray-50
               transition-all font-medium cursor-pointer"
          >
            Cancel
          </button>

          <button
            className="flex-1 px-4 py-2 bg-blue-600 text-white
               rounded-lg  cursor-pointer transition-all
               font-medium"
            onClick={handleSubmit}
          >
            {currentRecord ? "Update" : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecordMobile;
