import { Edit2, Plus, Search, Trash2 } from "lucide-react";
import React, { useState } from "react";
import RecordMobile from "./RecordMobile";
import {
  setSearchTerm,
  selectAllRecords,
  selectSearchTerm,
  deleteRecord,
  selectFilteredRecords,
} from "../store/recordsSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
function RecordTable() {
  const dispatch = useDispatch();
  const filteredRecords = useSelector(selectFilteredRecords);
  const searchTerm = useSelector(selectSearchTerm);
  const allRecords = useSelector(selectAllRecords);

  const storedRecords = [...filteredRecords].sort((a, b) => b.id - a.id);

  const [showModal, setShowModal] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const openCreateModal = () => {
    setCurrentRecord(null);
    setShowModal(true);
  };

  const openEditModal = (record) => {
    setCurrentRecord(record);
    setShowModal(true);
  };

  const closeModel = () => {
    setShowModal(false);
    setCurrentRecord(null);
  };
const handleDelete = (record) => {
  toast((t) => (
    <div className="flex flex-col gap-2">
      <span>Are you sure you want to delete "{record.name}"?</span>
      <div className="flex justify-end gap-2">
        <button onClick={() => toast.dismiss(t.id)}>Cancel</button>
        <button
          onClick={() => {
            dispatch(deleteRecord(record.id));
            toast.success("Record deleted successfully");
            toast.dismiss(t.id);
          }}
          className="bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  ));
};
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Employee Management
          </h1>
          <p className="text-gray-600">
            Manage employee records with Redux Toolkit
          </p>
        </div>

        {/* Search + Add Button */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                value={searchTerm}
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                type="text"
                placeholder="Search by name, email or position"
                className="w-full pl-10 pr-4 py-2 border border-gray-300
                   rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              className="flex items-center justify-center gap-2
                 bg-blue-600 text-white px-6 py-2 rounded-lg
                 hover:bg-blue-700 transition-all"
              onClick={openCreateModal}
            >
              <Plus size={20} />
              Add New Record
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {["ID", "Name", "Email", "Phone", "Position", "Actions"].map(
                    (title) => (
                      <th
                        key={title}
                        className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase"
                      >
                        {title}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {storedRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-4 text-center text-sm text-gray-700"
                    >
                      No records found
                    </td>
                  </tr>
                ) : (
                  storedRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-2 text-sm text-gray-900">
                        {record.id}
                      </td>
                      <td className="px-6 py-2 text-sm text-gray-900">
                        {record.name}
                      </td>
                      <td className="px-6 py-2 text-sm text-gray-900">
                        {record.email}
                      </td>
                      <td className="px-6 py-2 text-sm text-gray-900">
                        {record.phone}
                      </td>
                      <td className="px-6 py-2 text-sm text-gray-900">
                        {record.position}
                      </td>
                      <td className="px-6 py-2 text-sm text-gray-900">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEditModal(record)}
                            className="flex items-center gap-1 bg-blue-600 text-white
                              px-3 py-1.5 rounded hover:bg-blue-700 transition-all
                              text-sm font-medium"
                          >
                            <Edit2 size={16} /> Edit
                          </button>

                          <button
                            onClick={() => handleDelete(record)}
                            className="flex items-center gap-1 bg-red-600 text-white
                              px-3 py-1.5 rounded hover:bg-red-700 transition-all
                              text-sm font-medium"
                          >
                            <Trash2 size={16} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
            <p className="text-[10px] text-gray-600">
              Showing {storedRecords.length} of {allRecords.length} Records
            </p>
          </div>
        </div>
      </div>

      <RecordMobile
        isOpen={showModal}
        onClose={closeModel}
        currentRecord={currentRecord}
      />
    </div>
  );
}

export default RecordTable;
