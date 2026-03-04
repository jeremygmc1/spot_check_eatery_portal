import { useEffect, useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { submitNote, getLicenseNotesByEmployee } from "../services/Notes";

function Notes({ licenseNo, employeeId, initialNotes = [] }) {
  const [currentNote, setCurrentNote] = useState("");
  const [notes, setNotes] = useState(initialNotes);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setNotes(initialNotes);
  }, [initialNotes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!currentNote.trim()) {
      setMessage("Please enter a note.");
      return;
    }

    try {
      await submitNote(licenseNo, employeeId, currentNote);
      setMessage("Note saved successfully!");
      setCurrentNote("");
      const updatedNotes = await getLicenseNotesByEmployee(licenseNo, employeeId);
      setNotes(updatedNotes);
    } catch (error) {
      setMessage("Failed to save note. Please try again.");
    }
  };

  const sortedNotes = [...notes].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  ) || [];

  return (
    <div className="mt-4">
      <h5>Add Observation Note</h5>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            as="textarea"
            rows={4}
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
            placeholder="Enter your observations here..."
          />
        </Form.Group>
        <Button variant="success" type="submit">
          Submit Note
        </Button>
      </Form>
      {message && <div className="mt-2 text-success">{message}</div>}

      <hr />

      {sortedNotes.length > 0 && (
        <div className="mt-4">
          <h5>Previous Observations</h5>
          {sortedNotes.map((note, index) => (
            <Card key={index} className="mb-2">
              <Card.Body>
                <Card.Subtitle className="mb-2 text-muted">
                  {new Date(note.created_at).toLocaleString()}
                </Card.Subtitle>
                <Card.Text>{note.note}</Card.Text>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notes;