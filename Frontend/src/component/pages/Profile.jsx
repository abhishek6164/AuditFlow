import React from "react";

const Profile = () => {
  const audits = [12, 15, 14, 18, 16, 19];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Profile</h1>
        <p className="text-gray-500 text-sm">
          Your personal information and performance
        </p>
      </div>

      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white text-xl font-semibold">
              AP
            </div>

            <h2 className="mt-3 text-lg font-semibold">Abhishek Pipriye</h2>
            <p className="text-sm text-gray-500">Senior Field Auditor</p>

            <span className="text-green-500 text-sm mt-1">
              ✔ Verified Auditor
            </span>
          </div>

          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <p>
              <span className="font-medium">ID:</span> AUD-EMP-0042
            </p>
            <p>
              <span className="font-medium">Email:</span> abhishek@auditflow.com
            </p>
            <p>
              <span className="font-medium">Phone:</span> +91 98765 43210
            </p>
            <p>
              <span className="font-medium">Region:</span> South Mumbai
            </p>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Performance Overview
          </h3>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div className="bg-gray-100 p-3 rounded-lg text-center">
              <p className="text-lg font-semibold text-green-600">156</p>
              <p className="text-xs text-gray-500">Total Audits</p>
            </div>

            <div className="bg-gray-100 p-3 rounded-lg text-center">
              <p className="text-lg font-semibold text-green-600">18</p>
              <p className="text-xs text-gray-500">This Month</p>
            </div>

            <div className="bg-gray-100 p-3 rounded-lg text-center">
              <p className="text-lg font-semibold text-green-600">94%</p>
              <p className="text-xs text-gray-500">Approval Rate</p>
            </div>

            <div className="bg-red-100 p-3 rounded-lg text-center">
              <p className="text-lg font-semibold text-red-500">3</p>
              <p className="text-xs text-gray-500">Sent Back</p>
            </div>
          </div>

          {/* Approval Bar */}
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span>Approval Rate</span>
              <span>94%</span>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div className="bg-green-500 h-2 rounded-full w-[94%]"></div>
            </div>

            <p className="text-xs text-green-600 mt-2">
              Great job! Your approval rate is above average.
            </p>
          </div>

          {/* Alert */}
          <div className="mt-4 bg-yellow-100 border border-yellow-300 text-yellow-800 text-sm p-3 rounded-lg">
            ⚠ 3 audits sent back this month. Review the Help section for audit
            quality guidelines.
          </div>
        </div>
      </div>

      {/* Bottom Chart Section */}
      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h3 className="text-lg font-semibold mb-6 text-gray-800">
          Audits Completed (Last 6 Months)
        </h3>

        <div className="flex items-end gap-4 h-40">
          {audits.map((value, index) => (
            <div key={index} className="flex flex-col items-center w-40">
              <div
                className="w-28 bg-green-500 rounded-t"
                style={{ height: `${value * 6}px` }}
              ></div>
              <span className="text-xs mt-2 text-gray-500">
                M{index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;