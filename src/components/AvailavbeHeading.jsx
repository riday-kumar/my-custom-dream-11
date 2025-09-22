import React from "react";

const AvailavbeHeading = ({ handleSection, showSection }) => {
  return (
    <div className="flex justify-between items-center">
      <h1 className="font-bold text-2xl">Available Players</h1>
      <div className="flex gap-2">
        <button
          onClick={() => handleSection(true)}
          className={`btn text-[18px] text-black ${
            showSection && "btn-warning font-bold"
          }`}
        >
          Available
        </button>
        <button
          onClick={() => handleSection(false)}
          className={`btn text-[18px] text-black ${
            showSection || "btn-warning font-bold"
          }`}
        >
          Selected <span>(0)</span>
        </button>
      </div>
    </div>
  );
};

export default AvailavbeHeading;
