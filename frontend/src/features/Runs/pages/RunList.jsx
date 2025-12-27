import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import RunCard from "../components/RunCard.jsx";
import { fetchLogs } from "../api/demos.js";

const RunsList = ({ fetchData }) => {
  const { error, isLoading, data } = useQuery({
    queryKey: ["demo"],
    queryFn: fetchLogs,
    staleTime: 5000,
    enabled: fetchData,
  });

  if (isLoading || !fetchData)
    return <div className="p-6">Loading runs...</div>;
  if (error) return <div className="p-6">Error loading data</div>;

  return (
    <div className="h-full overflow-y-scroll bg-[#F6F7F9] px-8 py-10 rounded-md">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Runs</h1>
          <p className="text-gray-600 mt-1">
            Inspect past AI decision traces and pipelines
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((run) => (
            <RunCard key={run.id} data={run} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default RunsList;
