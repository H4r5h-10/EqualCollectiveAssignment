import { Eye, EyeClosed, Footprints } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import RenderValue from "../../../utils/RenderValue.jsx";
import wordBreak from "../../../utils/WordBreak.js";

const KeyCard = ({ stepData, stepNumber }) => {
  if (!stepData) return null;

  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
  }, [isOpen]);
  const sectionColors = {
    input: "border-blue-200 bg-blue-50",
    output: "border-green-200 bg-green-50",
    reasoning: "border-yellow-200 bg-yellow-50",
  };
  const { step: stepName, ...stepDetails } = stepData;

  return (
    <div className="relative rounded-lg bg-white text-black p-4 shadow-md border border-gray-200">
      {/* Timeline dot */}
      <div className="absolute -left-3 top-6 w-3 h-3 rounded-full bg-[#57C785]" />
      {/* Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full p-2 bg-[#57C785]/20 text-[#2E7D32]">
            <Footprints size={18} />
          </span>

          <div>
            <p className="text-xs text-gray-500">Step {stepNumber + 1 ?? ""}</p>
            <h2 className="font-semibold text-lg leading-tight">
              {wordBreak(stepName)}
            </h2>
          </div>
        </div>

        <span className="text-gray-500">
          {isOpen ? <Eye size={18} /> : <EyeClosed size={18} />}
        </span>
      </div>

      {/* Expandable content */}
      <div
        ref={contentRef}
        style={{ maxHeight: height }}
        className="overflow-hidden transition-all duration-500 ease-in-out"
      >
        <div className="mt-4 space-y-3">
          {Object.entries(stepDetails).map(([key, value]) => (
            <div
              key={key}
              className={`rounded-md ${
                sectionColors[key] || "bg-gray-50 border border-gray-200"
              } p-3`}
            >
              <p className="text-sm font-medium text-gray-700 mb-1">
                {wordBreak(key)}
              </p>

              <div className="text-sm text-gray-800">
                <RenderValue value={value} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyCard;
