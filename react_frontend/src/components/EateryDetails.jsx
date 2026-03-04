import Table from "react-bootstrap/Table";

function EateryDetails({ eatery = {} }) {
  return (
    <div className="mt-3">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th colSpan="2">Search Results</th>
          </tr>
          <tr>
            <th>Field</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Eatery Name</strong></td>
            <td>{eatery.eatery_name}</td>
          </tr>
          <tr>
            <td><strong>License No</strong></td>
            <td>{eatery.license_no}</td>
          </tr>
          <tr>
            <td><strong>Owner</strong></td>
            <td>{eatery.owner_name}</td>
          </tr>
          <tr>
            <td><strong>Contact</strong></td>
            <td>{eatery.owner_contact_no}</td>
          </tr>
          <tr>
            <td><strong>Last Checked</strong></td>
            <td>{eatery.last_checked_date}</td>
          </tr>
          <tr>
            <td><strong>Checked By</strong></td>
            <td>{eatery.last_check_by_name} ({eatery.last_check_by_eid})</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}

export default EateryDetails;