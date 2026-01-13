// RecordModel.jsx
import { X } from "lucide-react";
import { useDispatch } from "react-redux";
import { addRecords, updateRecords } from "../Store/Recordslice";
import { useState, useEffect, useCallback } from "react";

const RecordModel = ({ isOpen, onClose, currentRecord }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
  });

  // Populate form when editing, reset when creating / closed
  useEffect(() => {
    if (currentRecord) {
      setFormData({
        name: currentRecord.name ?? "",
        email: currentRecord.email ?? "",
        phone: currentRecord.phone ?? "",
        position: currentRecord.position ?? "",
      });
    } else {
      setFormData({ name: "", email: "", phone: "", position: "" });
    }
  }, [currentRecord, isOpen]);

  // close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = useCallback(() => {
    const name = (formData.name || "").trim();
    const email = (formData.email || "").trim();

    if (!name || !email) {
      alert("Name and email are required.");
      return;
    }

    // simple email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (currentRecord && currentRecord.id != null) {
      // pass id and data
      dispatch(updateRecords({ id: currentRecord.id, data: formData }));
    } else {
      dispatch(addRecords(formData));
    }

    onClose?.();
  }, [dispatch, formData, currentRecord, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50"
      onClick={(e) => {
        // close when clicking backdrop (but not when clicking inside modal)
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={currentRecord ? "Edit record" : "Create record"}
    >
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full">
        {/* header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold capitalize">
            {currentRecord ? "Update record" : "Register new record"}
          </h2>
          <button
            className="text-gray-600 hover:text-red-500 transition"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* form */}
        <div className="p-6 space-y-4">
          <div className="flex flex-col gap-1">
            <label className="font-medium">Name *</label>
            <input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              type="text"
              placeholder="Enter full name"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              autoFocus
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-medium">Email *</label>
            <input
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              type="email"
              placeholder="Enter email address"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-medium">Phone</label>
            <input
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              type="tel"
              placeholder="Enter phone number"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-medium">Position</label>
            <input
              value={formData.position}
              onChange={(e) =>
                setFormData({ ...formData, position: e.target.value })
              }
              type="text"
              placeholder="Enter position"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button
            className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
            onClick={handleSubmit}
          >
            {currentRecord ? "Update" : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecordModel;
