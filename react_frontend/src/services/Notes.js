import { spotCheckerAxiosWrapper } from "./_axios";

export const submitNote = async (licenseNo, employeeId, note) => {
  try {
    const { spotCheckerPost } = spotCheckerAxiosWrapper();
    const response = await spotCheckerPost("/notes", {
      license_no: licenseNo,
      employee_id: employeeId,
      note: note,
    });
    return response.data;
  } catch (error) {
    console.error("Error submitting note:", error);
    throw error;
  }
};

export const getLicenseNotesByEmployee = async (licenseNo, employeeId) => {
  try {
    const { spotCheckerGet } = spotCheckerAxiosWrapper();
    const response = await spotCheckerGet(`/notes/${employeeId}/${licenseNo}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching notes:", error);
    throw error;
  }
};

export const getEmployeeNotes = async (employeeId) => {
  try {
    const { spotCheckerGet } = spotCheckerAxiosWrapper();
    const response = await spotCheckerGet(`/notes/${employeeId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching employee notes:", error);
    throw error;
  }
};