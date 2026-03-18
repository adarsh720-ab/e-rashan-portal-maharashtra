import React from "react";
import { Search } from "lucide-react";

export const ApplicationStatus: React.FC = () => {
  const [searchId, setSearchId] = React.useState("");
  const [application, setApplication] = React.useState<any>(null);
  const [notFound, setNotFound] = React.useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Load applications from localStorage
    const data = JSON.parse(localStorage.getItem("rationCardList") || "[]");

    // Find application by ID or Aadhaar
    const found = data.find(
      (item: any) => item.applicationId === searchId || item.aadhaar === searchId
    );

    if (found) {
      // Calculate difference in days from submission
      const submittedDate = new Date(found.date);
      const now = new Date();
      const diffDays = Math.floor(
        (now.getTime() - submittedDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      // Set status based on days
      let status = "Submitted"; // Day 0
      if (diffDays >= 2 && diffDays < 5) status = "Under Processing"; // Day 2–4
      else if (diffDays >= 5) status = "Completed"; // Day 5+

      setApplication({ ...found, status });
      setNotFound(false);
    } else {
      setApplication(null);
      setNotFound(true);
    }
  };

  return (
    <div className="py-10 bg-gray-50 min-h-[500px]">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-2xl font-bold text-center mb-6">
          Track Application Status
        </h2>

        {/* SEARCH FORM */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Application ID / Aadhaar"
            className="flex-1 p-3 border rounded"
          />
          <button className="px-4 bg-blue-600 text-white rounded flex items-center gap-1">
            <Search size={16} /> Check
          </button>
        </form>

        {/* RESULT */}
        {application && (
          <div className="bg-white p-6 rounded shadow">

            <h3 className="font-bold text-lg mb-3">
              Application ID: {application.applicationId}
            </h3>

            <p><b>Name:</b> {application.fullName}</p>
            <p><b>Aadhaar:</b> {application.aadhaar}</p>
            <p><b>District:</b> {application.district}</p>
            <p><b>Date of Submission:</b> {application.date}</p>

            <div className="mt-4">
              <span
                className={`px-4 py-2 rounded-full font-bold ${
                  application.status === "Submitted"
                    ? "bg-blue-100 text-blue-700"
                    : application.status === "Under Processing"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {application.status}
              </span>
            </div>
          </div>
        )}

        {/* NOT FOUND */}
        {notFound && (
          <p className="text-center text-red-500 font-bold">
            No Application Found
          </p>
        )}

      </div>
    </div>
  );
};