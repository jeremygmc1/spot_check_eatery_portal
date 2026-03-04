import { useState } from "react";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { getPersonalizedList } from "../services/PersonalizedList";
import { normalSearch } from "../helper/searchHelper";

// Assignment 1b: Search Eatery list

function SearchEatery({ 
  employeeId, 
  employeeName,
  personalisedList, 
  onListUpdate, 
  onSearchSuccess,
  onViewPastChecks,
  onViewAllNotes,
  onLogout 
}) {
  const [searchMessage, setSearchMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const licenseNo = form.formSearchEatery.value;

    setSearchMessage("");

    try {
      const eateriesByEid = await getPersonalizedList(employeeId);
      const eateries = eateriesByEid.eateries;
      onListUpdate(eateries);
      const recordMatch = normalSearch(licenseNo, "license_no", eateries);
      if (recordMatch) {
        onSearchSuccess(recordMatch);
      } else {
        setSearchMessage("Record not found.");
      }
    } catch (error) {
      console.error("Error fetching personalized eatery list:", error);
      setSearchMessage("An error occurred while fetching the eatery list.");
    }
  };

  return (
    <Card>
      <Card.Body>
        <div className="mb-3 d-flex justify-content-between align-items-center">
          <span className="me-3">Hello {employeeName}! You have {personalisedList.length} record(s) for the week.</span>
          <Button variant="outline-danger" size="sm" onClick={onLogout}>
            Logout
          </Button>
        </div>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formSearchEatery">
            <Form.Label>License No.</Form.Label>
            <Form.Control type="text" placeholder="Eatery License No." />
          </Form.Group>
          <Button variant="secondary" type="button" className="me-2" onClick={onViewPastChecks}>
            View Past Records
          </Button>
          <Button variant="info" type="button" className="me-2" onClick={onViewAllNotes}>
            View All Notes
          </Button>
          <Button variant="primary" type="submit">
            Search License No.
          </Button>

          {searchMessage && (
            <div className="mt-3">
              {searchMessage}
            </div>
          )}
          
        </Form>
      </Card.Body>
    </Card>
  );
}

export default SearchEatery;