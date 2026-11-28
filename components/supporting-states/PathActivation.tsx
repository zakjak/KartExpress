import React from "react";
import { FaCheck } from "react-icons/fa6";

const paths = [
  {
    id: 1,
    title: "Save draft → return with verified phone",
  },
  {
    id: 2,
    title: "Unsupported location → waitlist, no dead end",
  },
  {
    id: 3,
    title: "Sole proprietor → show only relevant documents",
  },
  {
    id: 4,
    title: "Menu later → keep as a pre-launch task",
  },
  {
    id: 5,
    title: "Rates shared → agreement accepted → store activated",
  },
];

const PathActivation = () => {
  return (
    <div className="bg-[#EDF5F5] border p-4 rounded-2xl mt-4">
      <h1 className="font-bold text-[.9rem] text-[#0F254A]">
        A calm, complete path to activation.
      </h1>
      <div className="mt-4 flex flex-col gap-2">
        {paths.map((path) => (
          <div key={path.id} className="flex items-center gap-2">
            <FaCheck size={13} className="text-[#196F79]" />
            <span className="text-[.6rem] text-[#0F254A]">{path.title}</span>
          </div>
        ))}
      </div>
      <p className="text-[.6rem] mt-10 text-[#617084]">
        All sample names, data and stores are illustrative.
      </p>
    </div>
  );
};

export default PathActivation;
