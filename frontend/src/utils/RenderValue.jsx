import React from "react";
import wordBreak from "./WordBreak";

const RenderValue = ({ value }) => {
  // Primitive values
  if (value === null || typeof value !== "object") {
    return <span>{String(value)}</span>;
  }

  // Arrays
  if (Array.isArray(value)) {
    return (
      <ul className="ml-4 list-decimal list-inside">
        {value.map((item, index) => (
          <li key={index}>
            <RenderValue value={item} />
          </li>
        ))}
      </ul>
    );
  }

  // Objects
  return (
    <div className="ml-4 border-l border-gray-300 pl-2">
      {Object.entries(value).map(([key, val]) => (
        <div key={key} className="my-1">
          <strong>{wordBreak(key)}:</strong> <RenderValue value={val} />
        </div>
      ))}
    </div>
  );
};
export default RenderValue;
