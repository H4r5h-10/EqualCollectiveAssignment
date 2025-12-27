import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout.jsx";
import RunsList from "./features/Runs/pages/RunList.jsx";
import RunDetails from "./features/Runs/pages/RunDetails.jsx";
import { useEffect, useRef } from "react";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
const server = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

function App() {
  const initialLogsCall = async () => {
    try {
      const response = await axios.post(`${server}/api/run-demo`);
      return response.data;
    } catch (error) {
      console.error("Error in initial logs call:", error);
      throw error;
    }
  };
  const runDemoMutation = useMutation({
    mutationFn: initialLogsCall,
  });

  useEffect(() => {
    if (!runDemoMutation.isSuccess) {
      runDemoMutation.mutate();
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<RunsList fetchData={runDemoMutation.isSuccess} />}
          />
          <Route path="/runs/:id" element={<RunDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
