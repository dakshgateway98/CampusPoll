import axios from "axios";
import { API_BASE_URL } from "../config";

const getInstitute = async () => {
  const response = await axios.get(`${API_BASE_URL}/auth/getInstitute`);

  // Clean and transform the data
  const cleaned = response.data
    .filter(name => name.trim() !== "") // Remove empty or whitespace-only strings
    .map((name, index) => ({
      id: index,
      label: name,
      value: name.toLowerCase()
    }));

  return cleaned;
};

export default getInstitute;
