import axios from "axios";

const spotCheckerAxiosWrapper = () => {
  // Frontend Interview Question 1: Modify here to resolve frontend to backend communication
  const spotCheckerAxios = axios.create({
    baseURL: "http://localhost:8000/",
  });

  // Configure Axios instance request handling
  spotCheckerAxios.interceptors.request.use(
    (request) => request,
    (error) => Promise.reject(error)
  );

  // Configure Axios instance response handling
  spotCheckerAxios.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
  );

  const spotCheckerGet = async (path) => {
    try {
      const responseData = await spotCheckerAxios.get(path);
      return responseData;
    } catch (error) {
      return Promise.reject(error);
    }
  };

  const spotCheckerPost = async (path, reqBody = {}) => {
    try {
      const responseData = await spotCheckerAxios.post(path, reqBody);
      return responseData;
    } catch (error) {
      return Promise.reject(error);
    }
  };

  const spotCheckerGetBlob = async (path) => {
    try {
      const responseData = await spotCheckerAxios.get(path, {
        responseType: "blob",
      });
      return responseData;
    } catch (error) {
      return Promise.reject(error);
    }
  };

  return {
    spotCheckerGet,
    spotCheckerPost,
    spotCheckerGetBlob,
  };
};

export default spotCheckerAxiosWrapper;
