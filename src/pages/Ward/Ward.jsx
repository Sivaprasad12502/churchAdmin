import React, { useState, useEffect } from "react";
import {
  useCreateWard,
  useUpdateWard,
  useWards,
  useDeleteWard,
} from "../../hooks/useWards";
import UseForm from "../../hooks/UseForm";
import {
  Close,
  Add,
  Edit as EditIcon,
  Visibility,
  Delete as DeleteIcon,
  Save as SaveIcon,
  EditNote,
  Delete,
} from "@mui/icons-material";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";

const Ward = () => {
  const { values, setValues, handleChange, resetForm } = UseForm({
    ward_name: "",
    ward_number: "",
    place: "",
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedWard, setSelectedWard] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedWardId, setSelectedWardId] = useState(null);

  const { data: wards } = useWards();
  const addWard = useCreateWard();
  const updateWard = useUpdateWard();
  const deleteWard = useDeleteWard();

  const openAddForm = () => {
    resetForm();
    setIsEdit(false);
    setIsFormOpen(true);
  };

  const handleEdit = (ward) => {
    setValues(ward);
    setIsEdit(true);
    setIsFormOpen(true);
  };

  const handleView = (ward) => {
    setSelectedWard(ward);
    setIsViewOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const action = isEdit
      ? updateWard.mutateAsync({ id: values.id, data: values })
      : addWard.mutateAsync(values);

    action.then(() => {
      resetForm();
      setIsEdit(false);
      setIsFormOpen(false);
    });
  };

  /* ===== SEARCH ===== */
  const filteredWards =
    wards?.filter(
      (ward) =>
        ward.ward_name.toLowerCase().includes(search.toLowerCase()) ||
        ward.ward_number.toString().includes(search) ||
        ward.place.toLowerCase().includes(search.toLowerCase()),
    ) || [];

  /* ===== PAGINATION ===== */
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredWards.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredWards.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <div className="min-h-screen bg-[#f2f2f2] flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6">
        <div className="bg-white  border border-gray-900  shadow-[0_2px_4px_rgba(0,0,0,0.08)]">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4  border-b border-gray-900 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Wards
            </h2>
            <button
              onClick={openAddForm}
              className="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-lg bg-[#1E3A8A] text-white hover:bg-[#1e3a8a] transition-colors font-semibold"
            >
              <Add fontSize="small" />
              Add New
            </button>
          </div>

          {/* Search Bar */}
          <div className="p-4 md:p-6 border-b border-gray-200">
            <input
              type="text"
              placeholder="Search..."
              className="w-full md:w-80 px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:border-gray-400 focus:outline-none"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Table - Desktop */}
          <div className="overflow-x-auto">
            <table className="w-full border border-[#cfcfcf] border-collapse ">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  <th className="px-6 py-4 text-center text-lg font-bold text-gray-900 border border-[#cfcfcf]">
                    SI No
                  </th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-gray-900 border border-[#cfcfcf]">
                    Ward Name
                  </th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-gray-900 border border-[#cfcfcf]">
                    Ward Number
                  </th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-gray-900 border border-[#cfcfcf]">
                    Place
                  </th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-gray-900 border border-[#cfcfcf]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-8 text-center text-gray-500 border border-[#cfcfcf]"
                    >
                      No Wards found
                    </td>
                  </tr>
                ) : (
                  currentItems.map((ward, index) => (
                    <tr
                      key={ward.id}
                      className={`text-base border-b border-gray-200 ${index % 2 === 0 ? "bg-[#D6D1D1]" : "bg-white"}`}
                    >
                      <td className="px-4 py-2 text-base text-gray-900 border-2 border-[#cfcfcf]">
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className="px-4 py-2 text-base text-gray-900 border border-[#cfcfcf]">
                        {ward.ward_name}
                      </td>
                      <td className="px-4 py-2 text-base text-gray-900 border border-[#cfcfcf]">
                        {ward.ward_number}
                      </td>
                      <td className="px-4 py-2 text-base text-gray-900 border border-[#cfcfcf]">{ward.place}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(ward)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md  text-white transition-colors border border-[#21B6F3]"
                          >
                            <EditNote
                              fontSize="small"
                              className="text-[#21B6F3]"
                            />
                            <span className="text-sm font-medium text-[#21B6F3]">
                              Edit
                            </span>
                          </button>
                          {/* <button
                            onClick={() => handleView(ward)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md transition-colors border border-[#4f7f1a]"
                          >
                            <Visibility
                              fontSize="small"
                              className="text-[#4f7f1a]"
                            />
                            <span className="text-sm font-medium text-[#4f7f1a]">
                              View
                            </span>
                          </button> */}
                          <button
                            onClick={() => {
                              setConfirmOpen(true);
                              setSelectedWardId(ward.id);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md  text-white  transition-colors border border-[#ff0000]"
                          >
                            <Delete
                              fontSize="small"
                              className="text-[#ff0000]"
                            />
                            <span className="text-sm font-medium text-[#ff0000]">
                              Delete
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Cards - Mobile */}
          {/* <div className="md:hidden divide-y divide-gray-200">
            {currentItems.length === 0 ? (
              <div className="p-6 text-center text-gray-500">No families found</div>
            ) : (
              currentItems.map((ward, index) => (
                <div key={ward.id} className="p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500">SI No: {indexOfFirstItem + index + 1}</p>
                      <p className="font-semibold text-gray-900">{family.family_name}</p>
                      <p className="text-sm text-gray-600">{family.house_name}</p>
                      <p className="text-sm text-gray-600">{family.origin}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleEdit(family)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-cyan-400 text-white hover:bg-cyan-500 transition-colors text-sm"
                    >
                      <EditIcon fontSize="small" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleView(family)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors text-sm"
                    >
                      <Visibility fontSize="small" />
                      View
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure?')) {
                          deleteFamily.mutate(family.id);
                        }
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-red-500 text-white hover:bg-red-600 transition-colors text-sm"
                    >
                      <DeleteIcon fontSize="small" />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div> */}

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 md:p-6 border-t border-gray-200 gap-4">
            <p className="text-base text-gray-600">
              Showing {indexOfFirstItem + 1} to{" "}
              {Math.min(indexOfLastItem, wards?.length || 0)} of{" "}
              {wards?.length || 0} entries
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-4 py-2 rounded-md ${
                    currentPage === i + 1
                      ? "bg-[#1E3A8A] text-white"
                      : "border border-gray-300 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-black gap-2">
          <span className="font-medium">V 1.0.1</span>
          <span className="text-center">
            Copyright © 2024 Appzia Tec Solutions. All rights reserved.
          </span>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-[#1E3A8A] text-white px-6 py-4 rounded-t-xl flex items-center justify-between">
              <h3 className="text-xl font-bold uppercase">
                {isEdit ? "EDIT FAMILY" : "ADD NEW FAMILY"}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
              >
                <Close />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  Ward Name:
                </label>
                <input
                  type="text"
                  name="ward_name"
                  value={values.ward_name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  Ward Number:
                </label>
                <input
                  type="number"
                  name="ward_number"
                  value={values.ward_number}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  Place:
                </label>
                <input
                  type="text"
                  name="place"
                  value={values.place}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  required
                />
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1E3A8A] text-white hover:bg-[#1e3a8a] transition-colors font-semibold"
                >
                  <SaveIcon fontSize="small" />
                  SAVE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {/* View Modal */}
      {isViewOpen && selectedWard && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-[#1E3A8A] text-white px-6 py-4 rounded-t-xl flex items-center justify-between">
              <h3 className="text-xl font-bold uppercase">Ward Information</h3>
              <button
                onClick={() => setIsViewOpen(false)}
                className="hover:bg-white/20 rounded-lg p-1 transition-colors"
              >
                <Close />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              Image
              {selectedWard.family_image && (
                <div className="flex justify-center">
                  <div className="border-2 border-gray-300 rounded-lg p-2 bg-gray-50">
                    <img
                      src={selectedWard.family_image}
                      alt={selectedWard.family_name}
                      className="w-44 h-44 object-cover rounded-md"
                    />
                  </div>
                </div>
              )}
              Info Card
              <div className="border border-gray-300 rounded-lg divide-y">
                {/* Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Family Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedWard.family_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      House Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedWard.house_name}
                    </p>
                  </div>
                </div>
                Row
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">Origin</p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedWard.origin}
                  </p>
                </div>
                Row
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">History</p>
                  <p className="text-base text-gray-900 whitespace-pre-wrap">
                    {selectedWard.history}
                  </p>
                </div>
                Row
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">Ward</p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedWard.ward_name || selectedWard.ward}
                  </p>
                </div>
              </div>
              Footer Button
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setIsViewOpen(false)}
                  className="px-6 py-2.5 rounded-lg bg-[#1E3A8A] text-white hover:bg-[#1e3a8a] transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete Ward"
        message="Are you sure you want to delete this ward? This action cannot be undone."
        confirmText="Yes, Delete"
        onCancel={() => {
          setConfirmOpen(false);
          setSelectedWardId(null);
        }}
        onConfirm={() => {
          deleteWard.mutate(selectedWardId);
          setConfirmOpen(false);
          setSelectedWardId(null);
        }}
      />
    </div>
  );
};

export default Ward;
