import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getRunById } from "../api/demos.js";
import KeyCard from "../components/KeyCard.jsx";
import wordBreak from "../../../utils/WordBreak.js";
import { Button } from "@/components/ui/button";
import { Clipboard } from "lucide-react";
import { toast } from "sonner";

const RunDetails = () => {
  let { id } = useParams(); // get id first
  const { data, error, isLoading, isSuccess } = useQuery({
    queryKey: ["runDetails", id],
    queryFn: () => getRunById(id),
    enabled: !!id, // optional: ensures query runs only if id exists
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading run details</div>;
  if (isSuccess && data) {
    return (
      <div className="flex flex-col gap-12 w-full h-full overflow-y-scroll bg-[#F6F7F9] p-6 px-8 py-10 rounded-md">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-3xl">
            Run: <strong>{wordBreak(data?.name)}</strong>
          </h2>
          <Button
            variant="outline"
            className="flex items-center gap-2 hover:text-[#2E7D32] cursor-pointer"
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(data, null, 2));
              toast.success("JSON object copied to clipboard!", {
                duration: 2000,
              });
            }}
          >
            <Clipboard /> Copy JSON
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="space-y-2 text-sm text-gray-600">
            Run ID: {data?.id}
          </h3>
          <h3 className="space-y-2 text-sm text-gray-600">
            Started At: {new Date(data?.startedAt).toLocaleString()}
          </h3>
          <h3 className="space-y-2 text-sm text-gray-600">
            Finished At: {new Date(data?.finishedAt).toLocaleString()}
          </h3>
        </div>
        <div className="flex flex-col gap-4">
          {data?.steps.map((singleRunData, index) => {
            return (
              <KeyCard
                key={index}
                stepNumber={index}
                stepData={singleRunData}
              />
            );
          })}
        </div>
      </div>
    );
  }
};

export default RunDetails;
