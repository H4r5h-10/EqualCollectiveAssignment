import axios from "axios";
const server = "http://localhost:4000";

export const fetchLogs = async () => {
  try {
    const response = await axios.get(`${server}/api/runs`);
    return response.data;
  } catch (error) {
    console.error("Error fetching logs:", error);
    throw error;
  }
};

export const getRunById = async (id) => {
  try {
    const response = await axios.get(`${server}/api/runs/${id}`);
    console.log("Response data for getRunById:", response.data);
    return response.data;
  } catch (error) {
    console.error(`Error fetching run with id ${id}:`, error);
    throw error;
  }
};
