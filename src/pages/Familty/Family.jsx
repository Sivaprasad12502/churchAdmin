import React, { useState } from "react";
import UseForm from "../../hooks/UseForm";
import {
  useCreateFamily,
  useDeleteFamily,
  useFamilies,
  useUpdateFamily,
} from "../../hooks/useFamily";
import { useWards } from "../../hooks/useWards";
import {
  Close,
  Add,
  Edit as EditIcon,
  Visibility,
  Delete as DeleteIcon,
  Save as SaveIcon,
} from "@mui/icons-material";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";

const Family = () => {
  const { values, setValues, handleChange, resetForm } = UseForm({
    ward: "",
    family_name: "",
   
    history: "",
    origin: "",
    family_image: "",
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [confirmOpen,setConfirmOpen]=useState(false);
  const [selectedFamilyId,setSelectedFamilyId]=useState(null)

  const { data: families, isLoading, isError, error } = useFamilies();
  const { data: wards, isLoading: WardIsLoading } = useWards();
  const addFamily = useCreateFamily();
  const updateFamily = useUpdateFamily();
  const deleteFamily = useDeleteFamily();

  const openAddForm = () => {
    resetForm();
    setIsEdit(false);
    setIsFormOpen(true);
  };

  const handleEdit = (family) => {
    setValues(family);
    setIsEdit(true);
    setIsFormOpen(true);
  };

  const handleView = (family) => {
    setSelectedFamily(family);
    setIsViewOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("ward", values.ward);
    formData.append("family_name", values.family_name);
    formData.append("house_name", values.house_name);
    formData.append("history", values.history);
    formData.append("origin", values.origin);
    if (values.family_image instanceof File) {
      formData.append("family_image", values.family_image);
    }

    if (isEdit) {
      await updateFamily.mutateAsync({
        id: values.id,
        data: formData,
      });
    } else {
      await addFamily.mutateAsync(formData);
    }

    resetForm();
    setIsFormOpen(false);
    setIsEdit(false);
  };

  //search
  const filteredFamilies = families?.filter(
    (family) =>
      family.family_name.toLowerCase().includes(search.toLowerCase()) ||
      family.house_name.toLowerCase().includes(search.toLowerCase()) ||
      family.origin.toLowerCase().includes(search.toLowerCase()),
  );
  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems =
    filteredFamilies?.slice(indexOfFirstItem, indexOfLastItem) || [];
  const totalPages = Math.ceil((filteredFamilies?.length || 0) / itemsPerPage);

  if (isLoading) {
    return <div className="p-6 text-center">Loading families...</div>;
  }

  if (isError) {
    return (
      <div className="p-6 text-red-500">
        Failed to load families: {error?.message}
      </div>
    );
  }

  if (WardIsLoading) {
    return <div className="p-6 text-center">Loading wards...</div>;
  }
  if(families){
    console.log(families, 'from family')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6">
        <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-6 border-b border-gray-300 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Families
            </h2>
            <button
              onClick={openAddForm}
              className="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-lg bg-[#1e40af] text-white hover:bg-[#1e3a8a] transition-colors font-semibold"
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
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    SI No
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    Family Name
                  </th>
                
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    Origin
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      No families found
                    </td>
                  </tr>
                ) : (
                  currentItems.map((family, index) => (
                    <tr
                      key={family.id}
                      className={`border-b border-gray-200 ${index % 2 === 0 ? "bg-[#D6D1D1]" : "bg-white"}`}
                    >
                      <td className="px-6 py-4 text-gray-900">
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        {family.family_name}
                      </td>
                    
                      <td className="px-6 py-4 text-gray-900">
                        {family.origin}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(family)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md  text-white transition-colors border border-[#21B6F3]"
                          >
                            <EditIcon
                              fontSize="small"
                              className="text-[#21B6F3]"
                            />
                            <span className="text-sm font-medium text-[#21B6F3]">
                              Edit
                            </span>
                          </button>
                          <button
                            onClick={() => handleView(family)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md transition-colors border border-[#4f7f1a]"
                          >
                            <Visibility
                              fontSize="small"
                              className="text-[#4f7f1a]"
                            />
                            <span className="text-sm font-medium text-[#4f7f1a]">
                              View
                            </span>
                          </button>
                          <button
                            onClick={() => {
                              setConfirmOpen(true);
                              setSelectedFamilyId(family.id);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md  text-white  transition-colors border border-[#ff0000]"
                          >
                            <DeleteIcon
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
              currentItems.map((family, index) => (
                <div key={family.id} className="p-4 space-y-3">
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
            <p className="text-sm text-gray-600">
              Showing {indexOfFirstItem + 1} to{" "}
              {Math.min(indexOfLastItem, families?.length || 0)} of{" "}
              {families?.length || 0} entries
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
                      ? "bg-[#1e40af] text-white"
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
            <div className="bg-[#1e40af] text-white px-6 py-4 rounded-t-xl flex items-center justify-between">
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
                  Ward:
                </label>
                <select
                  name="ward"
                  value={values.ward}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  required
                >
                  <option value="">Select a ward</option>
                  {wards?.map((ward) => (
                    <option key={ward.id} value={ward.id}>
                      {ward.ward_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  Family Name:
                </label>
                <input
                  type="text"
                  name="family_name"
                  value={values.family_name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  required
                />
              </div>

            
              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  Origin:
                </label>
                <input
                  type="text"
                  name="origin"
                  value={values.origin}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  History:
                </label>
                <textarea
                  name="history"
                  value={values.history}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-900 mb-2">
                  Family Image:
                </label>
                <input
                  type="file"
                  name="family_image"
                  onChange={(e) =>
                    setValues({ ...values, family_image: e.target.files[0] })
                  }
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  accept="image/*"
                />
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1e40af] text-white hover:bg-[#1e3a8a] transition-colors font-semibold"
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
      {isViewOpen && selectedFamily && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-[#1e40af] text-white px-6 py-4 rounded-t-xl flex items-center justify-between">
              <h3 className="text-xl font-bold uppercase">
                Family Information
              </h3>
              <button
                onClick={() => setIsViewOpen(false)}
                className="hover:bg-white/20 rounded-lg p-1 transition-colors"
              >
                <Close />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Image */}
              {selectedFamily.family_image && (
                <div className="flex justify-center">
                  <div className="border-2 border-gray-300 rounded-lg p-2 bg-gray-50">
                    <img
                      src={selectedFamily.family_image}
                      alt={selectedFamily.family_name}
                      className="w-44 h-44 object-cover rounded-md"
                    />
                  </div>
                </div>
              )}

              {/* Info Card */}
              <div className="border border-gray-300 rounded-lg divide-y">
                {/* Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Family Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedFamily.family_name}
                    </p>
                  </div>
                 
                </div>

                {/* Row */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">Origin</p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedFamily.origin}
                  </p>
                </div>

                {/* Row */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">History</p>
                  <p className="text-base text-gray-900 whitespace-pre-wrap">
                    {selectedFamily.history}
                  </p>
                </div>

                {/* Row */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">Ward</p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedFamily.ward_name || selectedFamily.ward}
                  </p>
                </div>
              </div>

              {/* Footer Button */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setIsViewOpen(false)}
                  className="px-6 py-2.5 rounded-lg bg-[#1e40af] text-white hover:bg-[#1e3a8a] transition-colors font-semibold"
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
        title="Delete Family"
        message="Are you sure you want to delete this family? This action cannot be undone."
        confirmText="Yes, Delete"
        onCancel={() => {
          setConfirmOpen(false);
          setSelectedFamilyId(null);
        }}
        onConfirm={() => {
          deleteFamily.mutate(selectedFamilyId);
          setConfirmOpen(false);
          setSelectedFamilyId(null);
        }}
      />
    </div>
  );
};

export default Family;
