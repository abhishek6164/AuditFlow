import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { ArrowUpRight } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend);

const Overview = () => {

  const data = {
    labels: ["Pending", "In process", "Completed", "Scheduled"],
    datasets: [
      {
        data: [11, 24, 26, 39],
        backgroundColor: [
          "#0F766E",
          "#14B8A6",
          "#99F6E4",
          "#5EEAD4",
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "70%",
    plugins: {
      legend: { display: false },
    },
  };

  const stats = [
    { title: "Total Clients", value: "250", growth: "+12%" },
    { title: "Active Projects", value: "56", growth: "+4%" },
    { title: "Employees Assigned", value: "25", growth: "+9%" },
    { title: "Upcoming Deadlines", value: "11", growth: "-3%" },
  ];

  const projects = [
    { name: "HDFC South", client: "HDFC Bank", progress: 25, status: "On track" },
    { name: "SBI North", client: "SBI Bank", progress: 80, status: "Review" },
    { name: "Axis Audit", client: "Axis Bank", progress: 40, status: "On track" },
    { name: "HDFC West", client: "HDFC Bank", progress: 55, status: "Delayed" },
  ];

  const activity = [
    ["Audit Completed", "Completed", "HDFC Pune branch audit completed", "2 hours ago"],
    ["New Client Added", "Completed", "ICICI Bank added with 15 branches", "5 hours ago"],
    ["Report Submitted", "Pending", "Inspection report submitted", "5 hours ago"],
    ["Audit In Progress", "Progress", "Axis Bank inspection ongoing", "3 days ago"],
  ];

  return (

    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Dashboard Overview
          </h2>
          <p className="text-gray-500">
            Monitor audits and project performance
          </p>
        </div>

        <button className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-2 rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2">
          Add Project
          <ArrowUpRight size={18} />
        </button>

      </div>


      {/* STATS */}

      <div className="grid grid-cols-4 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className="relative bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl hover:-translate-y-1 transition"
          >

            <p className="text-gray-500 text-sm">
              {item.title}
            </p>

            <h3 className="text-3xl font-bold text-gray-800 mt-2">
              {item.value}
            </h3>

            <span className="text-green-600 text-xs font-medium mt-2 block">
              {item.growth} this month
            </span>

            {/* glow */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-teal-400/20 blur-2xl rounded-full"></div>

          </div>
        ))}

      </div>



      {/* MAIN GRID */}

      <div className="grid grid-cols-3 gap-6">


        {/* PROJECTS */}

        <div className="col-span-2 bg-white rounded-2xl shadow-md p-6 border">

          <div className="flex justify-between mb-5">

            <h3 className="font-semibold text-gray-800">
              Ongoing Projects
            </h3>

            <span className="text-teal-600 text-sm cursor-pointer hover:underline">
              View all
            </span>

          </div>

          <table className="w-full text-sm">

            <thead className="text-gray-400 border-b">

              <tr>
                <th className="text-left py-3">Project</th>
                <th className="text-left">Client</th>
                <th className="text-left">Progress</th>
                <th className="text-left">Status</th>
              </tr>

            </thead>

            <tbody>

              {projects.map((p, i) => (

                <tr key={i} className="border-b hover:bg-gray-50">

                  <td className="py-3 font-medium text-gray-700">
                    {p.name}
                  </td>

                  <td className="text-gray-500">
                    {p.client}
                  </td>

                  <td className="w-40">

                    <div className="w-full bg-gray-200 rounded-full h-2">

                      <div
                        className="bg-teal-500 h-2 rounded-full"
                        style={{ width: `${p.progress}%` }}
                      />

                    </div>

                    <span className="text-xs text-gray-500">
                      {p.progress}%
                    </span>

                  </td>

                  <td>

                    <span className={`text-xs px-3 py-1 rounded-full
                      ${p.status === "On track" && "bg-green-100 text-green-600"}
                      ${p.status === "Review" && "bg-yellow-100 text-yellow-600"}
                      ${p.status === "Delayed" && "bg-red-100 text-red-600"}
                    `}>
                      {p.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>



        {/* CHART */}

        <div className="bg-white rounded-2xl shadow-md p-6 border">

          <h3 className="font-semibold mb-5">
            Monthly Audit
          </h3>

          <div className="relative w-56 mx-auto">

            <Doughnut data={data} options={options} />

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <h2 className="text-2xl font-bold">
                79%
              </h2>

              <p className="text-xs text-gray-500 text-center">
                completion rate
              </p>

            </div>

          </div>

        </div>

      </div>



      {/* RECENT ACTIVITY */}

      <div className="bg-white p-6 rounded-2xl shadow-md border">

        <h3 className="text-lg font-semibold mb-6">
          Recent Activity
        </h3>

        <div className="space-y-6">

          {activity.map((a, i) => (

            <div key={i} className="flex items-start gap-4">

              <div className="w-3 h-3 bg-teal-500 rounded-full mt-2"></div>

              <div>

                <div className="flex items-center gap-3">

                  <h4 className="font-medium text-gray-800">
                    {a[0]}
                  </h4>

                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100">
                    {a[1]}
                  </span>

                </div>

                <p className="text-sm text-gray-500">
                  {a[2]}
                </p>

                <p className="text-xs text-gray-400">
                  {a[3]}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default Overview;