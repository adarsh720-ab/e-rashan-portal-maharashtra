import React from "react";
import { FileText, AlertCircle } from "lucide-react";

export const ApplyRationCard = () => {
  const [applications, setApplications] = React.useState<any[]>([]);
  const [editIndex, setEditIndex] = React.useState<number | null>(null);

  const [formData, setFormData] = React.useState({
    fullName: "",
    aadhaar: "",
    mobile: "",
    email: "",
    address: "",
    district: "",
    taluka: "",
    pincode: "",
  });

  // ✅ Load from localStorage
  React.useEffect(() => {
    const data = localStorage.getItem("rationCardList");
    if (data) {
      setApplications(JSON.parse(data));
    }
  }, []);

  // ✅ Save to localStorage
  const saveToLocal = (data: any[]) => {
    localStorage.setItem("rationCardList", JSON.stringify(data));
    setApplications(data);
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Submit / Update
  const handleSubmit = (e: any) => {
    e.preventDefault();

    let updated = [...applications];

    if (editIndex !== null) {
      updated[editIndex] = formData;
    } else {
      updated.push(formData);
    }

    saveToLocal(updated);

    setFormData({
      fullName: "",
      aadhaar: "",
      mobile: "",
      email: "",
      address: "",
      district: "",
      taluka: "",
      pincode: "",
    });

    setEditIndex(null);
  };

  // ✅ Edit
  const handleEdit = (index: number) => {
    setFormData(applications[index]);
    setEditIndex(index);
  };

  // ✅ Delete
  const handleDelete = (index: number) => {
    const updated = applications.filter((_, i) => i !== index);
    saveToLocal(updated);
  };

  // ✅ View
  const handleView = (data: any) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">

      <h2 className="text-xl font-bold mb-4 flex gap-2">
        <FileText /> Ration Card Form
      </h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 bg-white p-6 rounded shadow">

        <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="border p-2" />
        <input name="aadhaar" value={formData.aadhaar} onChange={handleChange} placeholder="Aadhaar" className="border p-2" />
        <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Mobile" className="border p-2" />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="border p-2" />

        <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="border p-2 col-span-2" />

        <input name="district" value={formData.district} onChange={handleChange} placeholder="District" className="border p-2" />
        <input name="taluka" value={formData.taluka} onChange={handleChange} placeholder="Taluka" className="border p-2" />
        <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" className="border p-2" />

        <button className="col-span-2 bg-blue-600 text-white p-2 rounded">
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      {/* TABLE */}
      <div className="mt-6 bg-white p-6 rounded shadow">
        <h3 className="font-bold mb-4">Applications List</h3>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Aadhaar</th>
              <th className="p-2 border">Mobile</th>
              <th className="p-2 border">District</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4">
                  No records found
                </td>
              </tr>
            )}

            {applications.map((app, index) => (
              <tr key={index} className="text-center">
                <td className="border p-2">{app.fullName}</td>
                <td className="border p-2">{app.aadhaar}</td>
                <td className="border p-2">{app.mobile}</td>
                <td className="border p-2">{app.district}</td>

                <td className="border p-2 space-x-2">
                  <button onClick={() => handleView(app)} className="bg-green-500 text-white px-2 py-1 rounded">
                    View
                  </button>

                  <button onClick={() => handleEdit(index)} className="bg-yellow-500 text-white px-2 py-1 rounded">
                    Edit
                  </button>

                  <button onClick={() => handleDelete(index)} className="bg-red-500 text-white px-2 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* NOTE */}
      {/* <div className="mt-4 bg-yellow-50 p-3 rounded flex gap-2">
        <AlertCircle />
        <p className="text-sm">
          Data is stored in browser (localStorage) — no backend used.
        </p>
      </div> */}

    </div>
  );
};