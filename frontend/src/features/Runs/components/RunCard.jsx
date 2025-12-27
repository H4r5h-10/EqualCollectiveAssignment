import { Link } from "react-router-dom";
import { CircleArrowOutUpRight, Clock } from "lucide-react";
import wordBreak from "@/utils/wordBreak.js";

const RunCard = ({ data }) => {
  return (
    <Link
      to={`/runs/${data.id}`}
      className="group relative rounded-lg bg-white p-5 border border-gray-200
                 hover:border-[#57C785] hover:shadow-md transition-all"
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold group-hover:text-[#2E7D32]">
          {wordBreak(data.name)}
        </h2>
        <CircleArrowOutUpRight
          size={18}
          className="text-gray-400 group-hover:text-[#2E7D32]"
        />
      </div>

      {/* Metadata */}
      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Clock size={14} />
          <span>{new Date(data.startedAt).toLocaleString()}</span>
        </div>

        <div className="text-xs text-gray-400 break-all">ID: {data.id}</div>
      </div>

      {/* Hover affordance */}
      <div className="absolute inset-0 rounded-lg ring-1 ring-transparent group-hover:ring-[#57C785]/30" />
    </Link>
  );
};

export default RunCard;
