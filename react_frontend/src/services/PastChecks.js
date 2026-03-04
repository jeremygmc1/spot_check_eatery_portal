import { spotCheckerAxiosWrapper } from "./_axios";

export const addPastCheck = async (licenseNo, employeeId, eateryName) => {
  try {
    const { spotCheckerPost } = spotCheckerAxiosWrapper();

    const response = await spotCheckerPost("/past-checks", {
      license_no: licenseNo,
      employee_id: employeeId,
      eatery_name: eateryName,
    });
    return response.data;
  } catch (error) {
    console.error("Error adding past check:", error);
    throw error;
  }
};

export const getEmployeePastChecks = async (employeeId) => {
  try {
    const { spotCheckerGet } = spotCheckerAxiosWrapper();
    const response = await spotCheckerGet(`/past-checks/${employeeId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching employee's past checks:", error);
    throw error;
  }
};