import React from "react";
import {
  Search,
  X,
  CheckCircle2,
  AlertCircle,
  Plus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const ShopDetailsModal = ({ shop, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        className="bg-white w-full max-w-xl rounded-xl shadow-xl"
      >
        <div className="flex justify-between items-center bg-[#1a365d] text-white p-4">
          <h3 className="font-bold text-lg">{shop.name}</h3>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p><b>Owner:</b> {shop.owner}</p>
          <p><b>Phone:</b> {shop.phone}</p>
          <p><b>Address:</b> {shop.address}</p>
          <p><b>Timing:</b> {shop.timing}</p>
          <p><b>Beneficiaries:</b> {shop.beneficiariesCount}</p>

          <p className="flex items-center gap-2">
            Status:{" "}
            {shop.status === "Active" ? (
              <CheckCircle2 className="text-green-500" />
            ) : (
              <AlertCircle className="text-red-500" />
            )}
            {shop.status}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export const FPSList = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [district, setDistrict] = React.useState("All");
  const [selectedShop, setSelectedShop] = React.useState(null);
  const [editIndex, setEditIndex] = React.useState<number | null>(null);

  const [shops, setShops] = React.useState(() => {
    const saved = localStorage.getItem("fpsShops");
    return saved ? JSON.parse(saved) : [
      {
        id: "FPS001",
        name: "Jai Maharashtra Grahak Bhandar",
        owner: "Suresh Patil",
        area: "Dadar West",
        district: "Mumbai",
        status: "Active",
        phone: "+91 9876543210",
        timing: "09:00 AM - 07:00 PM",
        address: "Shop No.12 Gokhale Road",
        lastStockUpdate: "Mar 10 2026",
        beneficiariesCount: 1250
      }
    ];
  });

  const [newShop, setNewShop] = React.useState({
    id: "",
    name: "",
    owner: "",
    area: "",
    district: "",
    phone: "",
    timing: "",
    address: "",
    beneficiariesCount: ""
  });

  // Save to localStorage whenever shops change
  React.useEffect(() => {
    localStorage.setItem("fpsShops", JSON.stringify(shops));
  }, [shops]);

  const handleAddOrUpdateShop = (e: React.FormEvent) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updated = [...shops];
      updated[editIndex] = { ...newShop, status: "Active", lastStockUpdate: new Date().toDateString() };
      setShops(updated);
      setEditIndex(null);
    } else {
      setShops([...shops, { ...newShop, status: "Active", lastStockUpdate: new Date().toDateString() }]);
    }

    setNewShop({
      id: "",
      name: "",
      owner: "",
      area: "",
      district: "",
      phone: "",
      timing: "",
      address: "",
      beneficiariesCount: ""
    });
  };

  const handleEdit = (index: number) => {
    setNewShop(shops[index]);
    setEditIndex(index);
    window.scrollTo(0, 0);
  };

  const handleDelete = (index: number) => {
    if (confirm("Are you sure you want to delete this shop?")) {
      const updated = shops.filter((_, i) => i !== index);
      setShops(updated);
    }
  };

  const filteredShops = shops.filter(shop => {
    const searchMatch =
      shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shop.id.toLowerCase().includes(searchTerm.toLowerCase());
    const districtMatch = district === "All" || shop.district === district;
    return searchMatch && districtMatch;
  });

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1a365d] mb-6">Fair Price Shops (FPS)</h2>

        {/* Add / Update Shop Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h3 className="font-bold mb-4 flex gap-2 items-center">
            <Plus size={18} /> {editIndex !== null ? "Update Fair Price Shop" : "Add Fair Price Shop"}
          </h3>

          <form onSubmit={handleAddOrUpdateShop} className="grid md:grid-cols-3 gap-4">
            {["id","name","owner","area","district","phone","timing","address","beneficiariesCount"].map(field => (
              <input
                key={field}
                type={field === "beneficiariesCount" ? "number" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, " $1")}
                value={newShop[field]}
                onChange={(e) => setNewShop({ ...newShop, [field]: e.target.value })}
                className="border p-2 rounded"
              />
            ))}
            <button className="bg-green-600 text-white p-2 rounded">
              {editIndex !== null ? "Update Shop" : "Add Shop"}
            </button>
          </form>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-4 mb-6">
          <input
            placeholder="Search Shop Name / ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border p-2 rounded w-64"
          />
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="border p-2 rounded">
            <option value="All">All Districts</option>
            {[...new Set(shops.map(shop => shop.district))].map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {/* Shops Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Shop ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Owner</th>
                <th className="p-3">District</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredShops.map((shop, index) => (
                <tr key={index} className="border-t">
                  <td className="p-3">{shop.id}</td>
                  <td className="p-3">{shop.name}</td>
                  <td className="p-3">{shop.owner}</td>
                  <td className="p-3">{shop.district}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      shop.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {shop.status}
                    </span>
                  </td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => setSelectedShop(shop)}
                      className="text-blue-600 font-semibold"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleEdit(index)}
                      className="text-yellow-600 font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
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

        {/* Modal */}
        <AnimatePresence>
          {selectedShop && (
            <ShopDetailsModal
              shop={selectedShop}
              onClose={() => setSelectedShop(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};