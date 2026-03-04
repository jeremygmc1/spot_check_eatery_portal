import { Modal, Button, Card, Table } from "react-bootstrap";

function PastChecks({ show, onHide, pastChecks = [] }) {
  const sortedChecks = [...pastChecks].sort((a, b) => 
      b.check_date.localeCompare(a.check_date)
    ) || [];  
    return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Past Checks History</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {sortedChecks.length === 0 ? (
          <p>No past checks found.</p>
        ) : (
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>License No</th>
                <th>Eatery Name</th>
              </tr>
            </thead>
            <tbody>
              {sortedChecks.map((check, index) => (
                <tr key={check.id || index}>
                  <td>{new Date(check.check_date).toLocaleString()}</td>
                  <td>{check.license_no}</td>
                  <td>{check.eatery_name}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default PastChecks;