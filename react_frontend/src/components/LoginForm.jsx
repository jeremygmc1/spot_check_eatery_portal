import { useState } from "react";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { sha1 } from "crypto-hash";
import { login } from "../services/Login";
import { getPersonalizedList } from "../services/PersonalizedList";

function LoginForm({ onLoginSuccess }) {
  const [loginActionMsg, setLoginActionMsg] = useState("");

  // Assignment 1a: Create/use endpoint for login
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const eid = form.formEID.value;
    const password = form.formPassword.value;
    const passwordHash = await sha1(password);

    try {
      const response = await login(eid, passwordHash);
      if (response.success) {
        setLoginActionMsg("Login successful");
        const eateriesByEid = await getPersonalizedList(response.eid);
        onLoginSuccess(
          {eid:response.eid, name: response.name}, 
          eateriesByEid.eateries || []
        );
      } else {
        setLoginActionMsg("Log in attempt Failed, please try again.");
      }
    } catch (error) {
      setLoginActionMsg("An error occurred during login. Please try again.");
    }
  };

  return (
    <Card>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formEID">
            <Form.Label>Employee ID</Form.Label>
            <Form.Control type="text" placeholder="Employee identity number" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>
          <Button variant="primary" type="submit">
            Retrieve & Save Personalized List
          </Button>
          {loginActionMsg && (
            <div className="mt-3">
              {loginActionMsg}
            </div>
          )}
        </Form>
      </Card.Body>
    </Card>
  );
}

export default LoginForm;