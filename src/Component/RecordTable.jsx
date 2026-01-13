import { Edit2, Plus, Search, Trash2 } from "lucide-react";
import RecordModel from "./RecordModel";
import {
  selectAllRecords,
  selectSearchTerm,
  selectFilteredRecords,
  deleteRecords,
  setSearchTerm,
} from "../Store/Recordslice";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

const RecordTable = () => {
  const dispatch = useDispatch();
  const filteredRecords = useSelector(selectFilteredRecords);
  const allRecords = useSelector(selectAllRecords);
  const searchTerm = useSelector(selectSearchTerm);

  // make a copy and sort newest first (numeric id assumed)
  const storeRecords = [...filteredRecords].sort((a, b) => b.id - a.id);

  // Modal state (use camelCase for clarity)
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

  const closeModal = () => {
    setCurrentRecord(null);
    setShowModal(false);
  };

  const handleDelete = (record) => {
    // simple confirmation before deleting
    if (!record) return;
    const ok = window.confirm(
      `Delete record "${record.name}" (ID: ${record.id})?`
    );
    if (!ok) return;

    // assume deleteRecords expects id as payload
    dispatch(deleteRecords(record.id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Employee Management
          </h1>
          <p className="text-gray-600">Manage employee records with RTK</p>
        </div>

        {/* Search and Add Button */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
                aria-hidden="true"
              />
              <input
                value={searchTerm}
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                type="text"
                placeholder="Search by name, email, or position"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Search records"
              />
            </div>

            <button
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all"
              onClick={openCreateModal}
            >
              <Plus size={20} /> Add New Record
            </button>
          </div>
        </div>

        {/* Employee Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase">
                    Phone
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase">
                    Position
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {storeRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-8 text-center text-gray-600"
                    >
                      No records found
                    </td>
                  </tr>
                ) : (
                  storeRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.position}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center gap-3">
                          <button
                            className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-md hover:bg-blue-200 transition-all"
                            onClick={() => openEditModal(record)}
                          >
                            <Edit2 size={16} /> Edit
                          </button>
                          <button
                            className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-md hover:bg-red-200 transition-all"
                            onClick={() => handleDelete(record)}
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

          {/* footer showing filtered vs total records */}
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
            <p className="text-sm text-gray-600">
              Showing {storeRecords.length} of {allRecords.length} records
            </p>
          </div>
        </div>
      </div>

      {/* Modal component — pass both onClose and onclose to be compatible with either prop name */}
      <RecordModel
        isOpen={showModal}
        onClose={closeModal}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default RecordTable;
