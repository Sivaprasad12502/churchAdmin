import React, { useEffect, useState } from "react";
import UseForm from "../../hooks/UseForm";
import {
  useCreateMembers,
  useDeleteMembers,
  useMembers,
  useUpdateMembers,
} from "../../hooks/useMembers";
import {
  Close,
  Add,
  Edit as EditIcon,
  Visibility,
  Delete as DeleteIcon,
  Save as SaveIcon,
} from "@mui/icons-material";
import { useGrades } from "../../hooks/useGrade";
import { useRelationships } from "../../hooks/useRealtionship";
import { useFamilies } from "../../hooks/useFamily";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";

const Member = () => {
  const { values, setValues, handleChange, resetForm } = UseForm({
    family: "",
    name: "",
    baptismal_name: "",
    gender: "",
    email: "",
    marital_status: "",
    spouse_name: "",
    dob: "",
    age: "",
    mobile_no: "",
    phone_no: "",
    blood_group: "",
    father_name: "",
    mother_name: "",
    date_of_baptism: "",
    parish_of_baptism: "",
    educational_qualification: "",
    sunday_school_qualification: "",
    profession: "",
    relationship: "",
    grade: "",
    joining_date: "",
    transferred_from: "",
    address: "",
    is_family_head: false,
    is_active: true,
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmOpen,setConfirmOpen]=useState(false);
  const [id,setId]=useState(null);
  const itemsPerPage = 5;
  const { data: members, isLoading, isError, error } = useMembers();
  const { data: family } = useFamilies();
  const { data: relationship } = useRelationships();
  const { data: grade } = useGrades();
  const addMember = useCreateMembers();
  const updateMember = useUpdateMembers();
  const deleteMember = useDeleteMembers();

  const openAddForm = () => {
    resetForm();
    setIsEdit(false);
    setIsFormOpen(true);
  };

  const handleEdit = (member) => {
    setValues(member);
    setIsEdit(true);
    setIsFormOpen(true);
  };
  const handleView = (member) => {
    setSelectedMember(member);
    setIsViewOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...values,
      dob: values.dob?.slice(0, 10),
      date_of_baptism: values.date_of_baptism?.slice(0, 10),
      joining_date: values.joining_date?.slice(0, 10),
    };

    const action = isEdit
      ? updateMember.mutateAsync({ id: values.id, data: payload })
      : addMember.mutateAsync(payload);

    action.then(() => {
      resetForm();
      setIsEdit(false);
      setIsFormOpen(false);
    });
  };

  /* ===== SEARCH ===== */
  const filteredMember =
    members?.filter((member) =>
      member.name.toLowerCase().includes(search.toLowerCase()),
    ) || [];

  /* ===== PAGINATION ===== */
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredMember.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredMember.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  if (isLoading) {
    return <div className="p-6 text-center">Loading member...</div>;
  }

  if (isError) {
    return (
      <div className="p-6 text-red-500">
        Failed to load member: {error?.message}
      </div>
    );
  }
  if (members) {
    console.log("Members fetched ", members);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6">
        <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-6 border-b border-gray-300 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Members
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
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    Gender
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    Father_name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    Mother_name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                    mobile_no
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
                      No Members found
                    </td>
                  </tr>
                ) : (
                  currentItems.map((member, index) => (
                    <tr
                      key={member.id}
                      className={`border-b border-gray-200 ${index % 2 === 0 ? "bg-[#D6D1D1]" : "bg-white"}`}
                    >
                      <td className="px-6 py-4 text-gray-900">
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className="px-6 py-4 text-gray-900">{member.name}</td>
                      <td className="px-6 py-4 text-gray-900">
                        {member.gender}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        {member.father_name}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        {member.mother_name}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        {member.mobile_no}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(member)}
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
                            onClick={() => handleView(member)}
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
                              setId(member.id)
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
                 currentItems.map((member, index) => (
                   <div key={member.id} className="p-4 space-y-3">
                     <div className="flex justify-between items-start">
                       <div className="space-y-1">
                         <p className="text-xs text-gray-500">SI No: {indexOfFirstItem + index + 1}</p>
                         <p className="font-semibold text-gray-900">{member.family_name}</p>
                         <p className="text-sm text-gray-600">{member.house_name}</p>
                         <p className="text-sm text-gray-600">{member.origin}</p>
                       </div>
                     </div>
                     <div className="flex flex-wrap gap-2">
                       <button
                         onClick={() => handleEdit(member)}
                         className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-cyan-400 text-white hover:bg-cyan-500 transition-colors text-sm"
                       >
                         <EditIcon fontSize="small" />
                         Edit
                       </button>
                       <button
                         onClick={() => handleView(member)}
                         className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors text-sm"
                       >
                         <Visibility fontSize="small" />
                         View
                       </button>
                       <button
                         onClick={() => {
                           if (window.confirm('Are you sure?')) {
                             deleteFamily.mutate(member.id);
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
              {Math.min(indexOfLastItem, members?.length || 0)} of{" "}
              {members?.length || 0} entries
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
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* FAMILY */}
              <div>
                <label className="block font-semibold mb-2">Family *</label>
                <select
                  name="family"
                  value={values.family}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                >
                  <option value="">Select Family</option>
                  {family?.map((fam) => (
                    <option key={fam.id} value={fam.id}>
                      {fam.family_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* NAME */}
              <div>
                <label className="block font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                />
              </div>

              {/* BAPTISMAL NAME */}
              <div>
                <label className="block font-semibold mb-2">
                  Baptismal Name
                </label>
                <input
                  type="text"
                  name="baptismal_name"
                  value={values.baptismal_name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              {/* GENDER */}
              <div>
                <label className="block font-semibold mb-2">Gender *</label>
                <select
                  name="gender"
                  value={values.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                </select>
              </div>

              {/* EMAIL */}
              <div>
                <label className="block font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              {/* MARITAL STATUS */}
              <div>
                <label className="block font-semibold mb-2">
                  Marital Status *
                </label>
                <select
                  name="marital_status"
                  value={values.marital_status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                >
                  <option value="">Select Marital Status</option>
                  <option value="SINGLE">Single</option>
                  <option value="MARRIED">Married</option>
                  <option value="WIDOWED">Widowed</option>
                </select>
              </div>

              {/* SPOUSE NAME */}
              {values.marital_status === "MARRIED" && (
                <div>
                  <label className="block font-semibold mb-2">
                    Spouse Name
                  </label>
                  <input
                    type="text"
                    name="spouse_name"
                    value={values.spouse_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                  />
                </div>
              )}

              {/* DOB */}
              <div>
                <label className="block font-semibold mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  name="dob"
                  value={values.dob}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                />
              </div>

              {/* CONTACT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="text"
                    name="mobile_no"
                    value={values.mobile_no}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone_no"
                    value={values.phone_no}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                  />
                </div>
              </div>

              {/* BLOOD GROUP */}
              <div>
                <label className="block font-semibold mb-2">Blood Group</label>
                <input
                  type="text"
                  name="blood_group"
                  value={values.blood_group}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              {/* PARENTS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-2">
                    Father's Name
                  </label>
                  <input
                    type="text"
                    name="father_name"
                    value={values.father_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Mother's Name
                  </label>
                  <input
                    type="text"
                    name="mother_name"
                    value={values.mother_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                  />
                </div>
              </div>

              {/* BAPTISM DETAILS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-2">
                    Date of Baptism
                  </label>
                  <input
                    type="date"
                    name="date_of_baptism"
                    value={values.date_of_baptism}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Parish of Baptism
                  </label>
                  <input
                    type="text"
                    name="parish_of_baptism"
                    value={values.parish_of_baptism}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 rounded-lg"
                  />
                </div>
              </div>

              {/* EDUCATION */}
              <div>
                <label className="block font-semibold mb-2">
                  Educational Qualification
                </label>
                <input
                  type="text"
                  name="educational_qualification"
                  value={values.educational_qualification}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Sunday School Qualification
                </label>
                <input
                  type="text"
                  name="sunday_school_qualification"
                  value={values.sunday_school_qualification}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              {/* PROFESSION */}
              <div>
                <label className="block font-semibold mb-2">Profession</label>
                <input
                  type="text"
                  name="profession"
                  value={values.profession}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Relationship</label>
                <select
                  name="relationship"
                  value={values.relationship}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                >
                  <option value="">Select Relationship</option>
                  {relationship?.map((relation) => (
                    <option key={relation.id} value={relation.id}>
                      {relation.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-2">Grade</label>
                <select
                  name="grade"
                  value={values.grade}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                  required
                >
                  <option value="">Select Grade</option>
                  {grade?.map((grade) => (
                    <option key={grade.id} value={grade.id}>
                      {grade.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-2">Joining Date</label>
                <input
                  type="date"
                  name="joining_date"
                  value={values.joining_date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">
                  transferred_from
                </label>
                <input
                  type="text"
                  name="transferred_from"
                  value={values.transferred_from}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              {/* ADDRESS */}
              <div>
                <label className="block font-semibold mb-2">Address</label>
                <textarea
                  name="address"
                  value={values.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 border-2 rounded-lg"
                />
              </div>

              {/* FAMILY HEAD */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="is_family_head"
                  checked={values.is_family_head}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      is_family_head: e.target.checked,
                    }))
                  }
                />
                <label className="font-semibold">Is Family Head</label>
              </div>

              {/* ACTIVE STATUS */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={values.is_active}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      is_active: e.target.checked,
                    }))
                  }
                />
                <label className="font-semibold">Active Member</label>
              </div>

              {/* SAVE */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-800 text-white rounded-lg font-semibold"
                >
                  SAVE MEMBER
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {/* View Modal */}
      {isViewOpen && selectedMember && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-[#1e40af] text-white px-6 py-4 rounded-t-xl flex items-center justify-between">
              <h3 className="text-xl font-bold uppercase">
                Member Information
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
              {selectedMember.image && (
                <div className="flex justify-center">
                  <div className="border-2 border-gray-300 rounded-lg p-2 bg-gray-50">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="w-44 h-44 object-cover rounded-md"
                    />
                  </div>
                </div>
              )}

              {/* Info Card */}
              {/* Info Card */}
              <div className="border border-gray-300 rounded-lg divide-y">
                {/* BASIC INFO */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Full Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Baptismal Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.baptismal_name}
                    </p>
                  </div>
                </div>

                {/* PERSONAL DETAILS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Gender
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.gender}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">Age</p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.age}
                    </p>
                  </div>
                </div>

                {/* DATES */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Date of Birth
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.dob}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Date of Baptism
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.date_of_baptism}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Joining Date
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.joining_date}
                    </p>
                  </div>
                </div>

                {/* FAMILY DETAILS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Father Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.father_name}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Mother Name
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.mother_name}
                    </p>
                  </div>
                </div>

                {/* MARITAL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Marital Status
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.marital_status}
                    </p>
                  </div>

                  {selectedMember.spouse_name && (
                    <div>
                      <p className="text-sm font-semibold text-gray-600">
                        Spouse Name
                      </p>
                      <p className="text-base font-medium text-gray-900">
                        {selectedMember.spouse_name}
                      </p>
                    </div>
                  )}
                </div>

                {/* CONTACT */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Mobile Number
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.mobile_no}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Phone Number
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.phone_no}
                    </p>
                  </div>
                </div>

                {/* OTHER INFO */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Blood Group
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.blood_group}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Profession
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.profession}
                    </p>
                  </div>
                </div>

                {/* EDUCATION */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">
                    Educational Qualification
                  </p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedMember.educational_qualification}
                  </p>
                </div>

                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">
                    Sunday School Qualification
                  </p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedMember.sunday_school_qualification}
                  </p>
                </div>

                {/* BAPTISM */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">
                    Parish of Baptism
                  </p>
                  <p className="text-base font-medium text-gray-900">
                    {selectedMember.parish_of_baptism}
                  </p>
                </div>

                {/* ADDRESS */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-600">Address</p>
                  <p className="text-base text-gray-900 whitespace-pre-wrap">
                    {selectedMember.address}
                  </p>
                </div>

                {/* STATUS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Family Head
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.is_family_head ? "Yes" : "No"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-600">
                      Active Status
                    </p>
                    <p className="text-base font-medium text-gray-900">
                      {selectedMember.is_active ? "Active" : "Inactive"}
                    </p>
                  </div>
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
        title="Delete Member"
        message="Are you sure you want to delete this member? This action cannot be undone."
        confirmText="Yes, Delete"
        onCancel={() => {
          setConfirmOpen(false);
          setId(null);
        }}
        onConfirm={() => {
          deleteMember.mutate(id);
          setConfirmOpen(false);
          setId(null);
        }}
      />
    </div>
  );
};

export default Member;
