import React from "react";
import { Search, Eye } from "lucide-react";

const MyAudits = () => {

  const audits = [
    {
      id: "AUD-2024-001",
      bank: "HDFC Bank",
      branch: "Fort Branch",
      location: "South Mumbai",
      date: "30 Jan 2024",
      priority: "High",
      status: "Assigned"
    },
    {
      id: "AUD-2024-002",
      bank: "ICICI Bank",
      branch: "Andheri West",
      location: "Western Suburbs",
      date: "30 Jan 2024",
      priority: "High",
      status: "In Progress"
    },
    {
      id: "AUD-2024-003",
      bank: "SBI",
      branch: "Colaba Branch",
      location: "South Mumbai",
      date: "31 Jan 2024",
      priority: "Medium",
      status: "Submitted"
    },
    {
      id: "AUD-2024-004",
      bank: "HDFC Bank",
      branch: "BKC Branch",
      location: "Bandra Kurla Complex",
      date: "1 Feb 2024",
      priority: "Medium",
      status: "Approved"
    },
    {
      id: "AUD-2024-005",
      bank: "Axis Bank",
      branch: "Lower Parel",
      location: "Central Mumbai",
      date: "2 Feb 2024",
      priority: "Low",
      status: "Sent Back"
    },
    {
      id: "AUD-2024-006",
      bank: "SBI",
      branch: "Dadar Branch",
      location: "Central Mumbai",
      date: "31 Jan 2024",
      priority: "High",
      status: "Assigned"
    },
    {
      id: "AUD-2024-007",
      bank: "HDFC Bank",
      branch: "Powai Branch",
      location: "Eastern Suburbs",
      date: "3 Feb 2024",
      priority: "Low",
      status: "In Progress"
    }
  ];

  const priorityStyle = (priority) => {
    if (priority === "High") return "bg-red-100 text-red-600";
    if (priority === "Medium") return "bg-yellow-100 text-yellow-600";
    if (priority === "Low") return "bg-gray-100 text-gray-600";
  };

  const statusStyle = (status) => {
    if (status === "Assigned") return "bg-gray-100 text-gray-600";
    if (status === "In Progress") return "bg-blue-100 text-blue-600";
    if (status === "Submitted") return "bg-purple-100 text-purple-600";
    if (status === "Approved") return "bg-green-100 text-green-600";
    if (status === "Sent Back") return "bg-red-100 text-red-600";
  };

  return (

    <div className="space-y-6">

      {/* HEADER */}

      <div>

        <h1 className="text-3xl font-bold text-gray-800">
          My Audits
        </h1>

        <p className="text-gray-500 text-sm">
          View and manage your assigned audits
        </p>

      </div>


      {/* FILTER SECTION */}

      <div className="bg-white/80 backdrop-blur-lg border border-gray-200 p-5 rounded-2xl shadow-sm">

        <p className="text-sm font-semibold mb-4">
          Filters
        </p>

        <div className="grid grid-cols-4 gap-4">

          {/* Search */}

          <div className="relative">

            <Search
              size={16}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search audit..."
              className="w-full border rounded-xl pl-9 pr-3 py-2 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
            />

          </div>


          <select className="border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-teal-400">
            <option>All Banks</option>
            <option>HDFC Bank</option>
            <option>SBI</option>
            <option>ICICI Bank</option>
            <option>Axis Bank</option>
          </select>

          <select className="border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-teal-400">
            <option>All Status</option>
            <option>Assigned</option>
            <option>In Progress</option>
            <option>Submitted</option>
            <option>Approved</option>
            <option>Sent Back</option>
          </select>

          <select className="border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-teal-400">
            <option>All Priority</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

        </div>

      </div>


      {/* TABLE */}

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">

            <tr className="text-left">

              <th className="p-4">Audit ID</th>
              <th className="p-4">Bank</th>
              <th className="p-4">Branch</th>
              <th className="p-4">Location</th>
              <th className="p-4">Date</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>

            </tr>

          </thead>

          <tbody>

            {audits.map((audit, index) => (

              <tr
                key={index}
                className="border-t hover:bg-gray-50 transition"
              >

                <td className="p-4 font-semibold text-teal-600">
                  {audit.id}
                </td>

                <td className="p-4 font-medium">
                  {audit.bank}
                </td>

                <td className="p-4">
                  {audit.branch}
                </td>

                <td className="p-4 text-gray-500">
                  {audit.location}
                </td>

                <td className="p-4">
                  {audit.date}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityStyle(audit.priority)}`}
                  >
                    {audit.priority}
                  </span>

                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(audit.status)}`}
                  >
                    {audit.status}
                  </span>

                </td>

                <td className="p-4 text-right">

                  <button
                    className="flex items-center gap-1 text-teal-600 hover:text-teal-800 transition"
                  >
                    <Eye size={16} />
                    View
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

export default MyAudits;