import React from "react";

const Reports = () => {

  const reports = [
    {
      id: "RPT-001",
      auditId: "AUD-2024-004",
      bank: "HDFC Bank",
      branch: "BKC Branch",
      date: "25 Jan 2024",
      status: "Approved"
    },
    {
      id: "RPT-002",
      auditId: "AUD-2024-003",
      bank: "SBI",
      branch: "Colaba Branch",
      date: "28 Jan 2024",
      status: "Submitted"
    },
    {
      id: "RPT-003",
      auditId: "AUD-2023-045",
      bank: "ICICI Bank",
      branch: "Thane Branch",
      date: "20 Jan 2024",
      status: "Approved"
    },
    {
      id: "RPT-004",
      auditId: "AUD-2024-005",
      bank: "Axis Bank",
      branch: "Lower Parel",
      date: "29 Jan 2024",
      status: "Sent Back"
    },
    {
      id: "RPT-005",
      auditId: "AUD-2023-042",
      bank: "HDFC Bank",
      branch: "Fort Branch",
      date: "15 Jan 2024",
      status: "Approved"
    }
  ];


  const getStatusStyle = (status) => {
    if (status === "Approved")
      return "bg-green-100 text-green-600";
    if (status === "Submitted")
      return "bg-purple-100 text-purple-600";
    if (status === "Sent Back")
      return "bg-red-100 text-red-600";

    return "";
  };


  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Reports</h1>
        <p className="text-sm text-gray-500">
          View and download your completed audit reports
        </p>
      </div>


      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-lg">
            📄
          </div>
          <div>
            <p className="text-xl font-semibold">3</p>
            <p className="text-sm text-gray-500">Approved Reports</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-lg">
            📑
          </div>
          <div>
            <p className="text-xl font-semibold">1</p>
            <p className="text-sm text-gray-500">Pending Review</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
          <div className="bg-red-100 p-3 rounded-lg">
            📁
          </div>
          <div>
            <p className="text-xl font-semibold">1</p>
            <p className="text-sm text-gray-500">Sent Back</p>
          </div>
        </div>

      </div>



      {/* Table Section */}
      <div className="bg-white rounded-xl shadow">

        {/* Table Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-gray-700">
            All Reports
          </h2>

          <input
            type="text"
            placeholder="Search reports..."
            className="border rounded-lg px-3 py-1 text-sm outline-none"
          />
        </div>



        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead className="text-gray-500 border-b">
              <tr className="text-left">
                <th className="p-3">Report ID</th>
                <th className="p-3">Audit ID</th>
                <th className="p-3">Bank</th>
                <th className="p-3">Branch</th>
                <th className="p-3">Submitted Date</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>

              {reports.map((report, index) => (

                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">{report.id}</td>

                  <td className="p-3 text-green-600 font-medium">
                    {report.auditId}
                  </td>

                  <td className="p-3">{report.bank}</td>

                  <td className="p-3">{report.branch}</td>

                  <td className="p-3">{report.date}</td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                        report.status
                      )}`}
                    >
                      {report.status}
                    </span>
                  </td>

                  <td className="p-3 text-right flex gap-2 justify-end">

                    <button className="text-gray-600 hover:text-black">
                      👁 View
                    </button>

                    {report.status === "Approved" && (
                      <button className="border px-3 py-1 rounded-lg text-green-600 hover:bg-green-50">
                        Download
                      </button>
                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Reports;