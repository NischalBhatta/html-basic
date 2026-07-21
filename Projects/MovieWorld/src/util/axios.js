import axios from "axios";
const apiKey = import.meta.env.VITE_APIKEY;
const apiEnd = `https://omdbapi.com/?apikey=${apiKey}&t=s`;
export const fetchFromAPI = async (str) => {
  try {
    const url = apiEnd + "t=" + str;
    const response = await axios.get();
  } catch (error) {
    console.log(error);
  }
};
