import React, { useState } from "react";

const Calendar = () => {

  const [date, setDate] = useState(new Date());

  const events = {
    1: "medium",
    2: "low",
    5: "high",
    8: "low",
    12: "medium",
    15: "high",
    20: "medium"
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getColor = (type) => {
    if (type === "high") return "bg-red-500";
    if (type === "medium") return "bg-green-500";
    if (type === "low") return "bg-gray-400";
  };

  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const today = new Date().getDate();

  const days = [];

  for (let i = 0; i < firstDay; i++) days.push("");
  for (let i = 1; i <= totalDays; i++) days.push(i);

  const prevMonth = () => setDate(new Date(year, month - 1, 1));
  const nextMonth = () => setDate(new Date(year, month + 1, 1));

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <div className="grid grid-cols-3 gap-6">

        {/* Calendar */}

        <div className="col-span-2 bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg p-6">

          {/* Header */}

          <div className="flex justify-between items-center mb-6">

            <h2 className="font-semibold text-lg">
              {months[month]} {year}
            </h2>

            <div className="flex gap-2">

              <button
                onClick={prevMonth}
                className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-teal-100 transition"
              >
                ◀
              </button>

              <button
                onClick={nextMonth}
                className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-teal-100 transition"
              >
                ▶
              </button>

            </div>

          </div>

          {/* Weekdays */}

          <div className="grid grid-cols-7 text-sm text-gray-500 mb-4">
            <div>Sun</div><div>Mon</div><div>Tue</div>
            <div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>

          {/* Calendar grid */}

          <div className="grid grid-cols-7 gap-3">

            {days.map((day, i) => (
              <div
                key={i}
                className="h-16 flex flex-col items-center justify-center rounded-xl hover:bg-teal-50 hover:scale-105 transition cursor-pointer"
              >

                <span
                  className={`font-medium ${day === today
                      ? "bg-teal-500 text-white w-7 h-7 rounded-full flex items-center justify-center"
                      : "text-gray-700"
                    }`}
                >
                  {day}
                </span>

                {events[day] && (
                  <div className={`w-2 h-2 rounded-full mt-1 ${getColor(events[day])}`} />
                )}

              </div>
            ))}

          </div>

          {/* Legend */}

          <div className="flex gap-6 mt-6 text-xs">

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              High
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Medium
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              Low
            </div>

          </div>

        </div>


        {/* Visits */}

        <div className="bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg p-6">

          <h3 className="font-semibold mb-4">
            Selected Visits
          </h3>

          <div className="space-y-4">

            <div className="border rounded-xl p-3 hover:shadow-md transition">

              <div className="flex justify-between">

                <div>
                  <p className="font-medium">HDFC Bank</p>
                  <p className="text-xs text-gray-500">Fort Branch</p>
                  <p className="text-xs text-teal-600">AUD-2024-001</p>
                </div>

                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                  High
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Calendar;