import React from "react";
import { Users, Search, Download, Filter, Plus, X } from "lucide-react";

export const BeneficiaryList = () => {
  const [beneficiaries, setBeneficiaries] = React.useState(() => {
    const saved = localStorage.getItem("beneficiariesList");
    return saved ? JSON.parse(saved) : [];
  });
  const [searchTerm, setSearchTerm] = React.useState("");
  const [cardType, setCardType] = React.useState("All");
  const [editIndex, setEditIndex] = React.useState<number | null>(null);
  const [viewIndex, setViewIndex] = React.useState<number | null>(null);

  const [newBeneficiary, setNewBeneficiary] = React.useState({
    name: "",
    cardNo: "",
    type: "PHH",
    familySize: "",
    district: "",
    village: ""
  });

  // Save to localStorage whenever beneficiaries change
  React.useEffect(() => {
    localStorage.setItem("beneficiariesList", JSON.stringify(beneficiaries));
  }, [beneficiaries]);

  // Add or Update Beneficiary
  const handleAddOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updated = [...beneficiaries];
      updated[editIndex] = newBeneficiary;
      setBeneficiaries(updated);
      setEditIndex(null);
    } else {
      setBeneficiaries([...beneficiaries, newBeneficiary]);
    }

    setNewBeneficiary({
      name: "",
      cardNo: "",
      type: "PHH",
      familySize: "",
      district: "",
      village: ""
    });
  };

  const handleEdit = (index: number) => {
    setNewBeneficiary(beneficiaries[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (index: number) => {
    if (confirm("Are you sure you want to delete this beneficiary?")) {
      const updated = beneficiaries.filter((_, i) => i !== index);
      setBeneficiaries(updated);
    }
  };

  const filteredBeneficiaries = beneficiaries.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.cardNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = cardType === "All" || b.type === cardType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#1a365d] mb-6">
          Beneficiary List
        </h2>

        {/* Add / Update Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Plus size={18} /> {editIndex !== null ? "Update Beneficiary" : "Add Beneficiary"}
          </h3>

          <form onSubmit={handleAddOrUpdate} className="grid md:grid-cols-3 gap-4">
            {["name", "cardNo", "familySize", "district", "village"].map(field => (
              <input
                key={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={newBeneficiary[field]}
                onChange={(e) => setNewBeneficiary({ ...newBeneficiary, [field]: e.target.value })}
                className="border p-2 rounded"
                required={field === "name" || field === "cardNo"}
              />
            ))}

            <select
              value={newBeneficiary.type}
              onChange={(e) => setNewBeneficiary({ ...newBeneficiary, type: e.target.value })}
              className="border p-2 rounded"
            >
              <option value="PHH">PHH</option>
              <option value="AAY">AAY</option>
              <option value="NPHH">NPHH</option>
            </select>

            <button className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2">
              <Plus size={16} /> {editIndex !== null ? "Update" : "Add"}
            </button>
          </form>
        </div>

        {/* Search Filter */}
        <div className="flex gap-4 mb-6">
          <input
            placeholder="Search Name / Card No"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border p-2 rounded w-64"
          />
          <select
            value={cardType}
            onChange={(e) => setCardType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="All">All</option>
            <option value="PHH">PHH</option>
            <option value="AAY">AAY</option>
            <option value="NPHH">NPHH</option>
          </select>
        </div>

        {/* Table */}
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Card No</th>
              <th className="p-3">Type</th>
              <th className="p-3">Family</th>
              <th className="p-3">District</th>
              <th className="p-3">Village</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBeneficiaries.map((b, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{b.name}</td>
                <td className="p-3 text-blue-600">{b.cardNo}</td>
                <td className="p-3">{b.type}</td>
                <td className="p-3">{b.familySize}</td>
                <td className="p-3">{b.district}</td>
                <td className="p-3">{b.village}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => handleEdit(i)}
                    className="text-yellow-600 font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(i)}
                    className="text-red-600 font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};