import React from "react";
import { Infos } from "../../collection/Infos";
import { Prios } from "../../collection/Prios";

const Stats = () => {
  return (
    <div className="p-8 space-y-8 ">
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Infos.map((info, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6 flex flex-col items-center justify-center"
            >
              <p className="text-3xl font-bold text-indigo-600">
                {info.Integer}
              </p>
              <p className="text-sm text-gray-500 mt-2">{info.Label}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Priorities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Prios.map((prio, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6 flex items-center justify-between"
            >
              <div className="flex flex-row items-center-safe w-full">
                <p className="text-2xl font-bold text-gray-800 ">
                  {prio.Integer}
                </p>
                <p className=" w-full text-sm text-gray-500 text-center">
                  {prio.Priority}
                </p>
              </div>

              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
