import React from "react";
import Assigned from "./Dashboard/Assigned";
import Stats from "./Dashboard/Stats";
import Task from "./Dashboard/Task";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 grid grid-cols-1 lg:grid-cols-3">
      <div className="lg:col-span-2 p-6 lg:p-10 space-y-8">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-md">
          <h1 className="text-3xl font-bold">Hello, User 👋</h1>
          <p className="text-blue-100 mt-1">Here’s your dashboard overview</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <Stats />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition">
            <Assigned />
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition flex flex-col">
            <p className="font-bold text-xl mb-4">Task For Today</p>

            <div className="flex-1 flex items-center justify-center text-gray-400">
              No tasks for today
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-lg p-6 flex flex-col gap-6 lg:sticky top-0 h-screen overflow-y-auto">
        <div>
          <h2 className="text-lg font-semibold text-gray-500">Tasks</h2>
          <h2 className="text-2xl font-bold text-gray-800">April 16, 2026</h2>
        </div>

        <div className="space-y-6">
          <Task />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
