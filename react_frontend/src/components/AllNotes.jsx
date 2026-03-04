import { Modal, Button, Card } from "react-bootstrap";

function AllNotes({ show, onHide, notes = [] }) {
  const sortedNotes = [...notes].sort((a, b) => 
      b.created_at.localeCompare(a.created_at)
    ) || [];  
  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>All Notes For You</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {sortedNotes.length === 0 ? (
          <p>No notes found.</p>
        ) : (
          sortedNotes.map((note, index) => (
            <Card key={index} className="mb-3">
              <Card.Body>
                <Card.Title>License No: {note.license_no}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {new Date(note.created_at).toLocaleString()}
                </Card.Subtitle>
                <Card.Text>{note.note}</Card.Text>
              </Card.Body>
            </Card>
          ))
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

export default AllNotes;