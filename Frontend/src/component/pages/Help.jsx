import React from "react";

const Help = () => {
  return (
    <div className="p-6 space-y-6">

      <div>
        <h1 className="text-2xl font-semibold">Help & Guidelines</h1>
        <p className="text-gray-500 text-sm">
          Audit best practices and frequently asked questions
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
        <p className="text-green-700 font-medium">💡 Pro Tip</p>
        <p className="text-sm text-gray-600">
          Save your audit as draft frequently during field visits.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Audit Checklist Guidelines</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm text-gray-600">
            <li>Always complete all sections before submitting</li>
            <li>Mark questions as N/A only when applicable</li>
            <li>Add comments for "No" responses</li>
            <li>Capture photographic evidence</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Do's</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm text-gray-600">
            <li>Arrive at branch on time</li>
            <li>Introduce yourself to branch manager</li>
            <li>Take clear photos</li>
            <li>Document observations in real-time</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4 text-red-500">Don'ts</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm text-gray-600">
            <li>Don't skip questions</li>
            <li>Don't submit without reviewing</li>
            <li>Don't upload blurry photos</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Sample Evidence Guidelines</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm text-gray-600">
            <li>Photos should be clear</li>
            <li>Show the complete item</li>
            <li>Include labels or tags</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Help;