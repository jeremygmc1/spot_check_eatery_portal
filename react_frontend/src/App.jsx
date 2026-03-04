import { useState, useEffect } from "react";

import Card from "react-bootstrap/Card";
import Toast from "react-bootstrap/Toast";
import ToastContainer from "react-bootstrap/ToastContainer";

import { getPersonalizedList } from "./services/PersonalizedList";
import { getLicenseNotesByEmployee, getEmployeeNotes } from "./services/Notes";
import { addPastCheck, getEmployeePastChecks } from "./services/PastChecks";
import LoginForm from "./components/LoginForm";
import SearchEatery from "./components/SearchEatery";
import Notes from "./components/Notes";
import AllNotes from "./components/AllNotes";
import EateryDetails from "./components/EateryDetails";
import PastChecks from "./components/PastChecks";
import "./App.css";

function App() {
  const [loggedInSession, setLoggedInSession] = useState(() => {
    const saved = localStorage.getItem("loggedInSession");
    return saved ? JSON.parse(saved) : {};
  });
  const [personalisedList, setPersonalisedList] = useState(() => {
    const saved = localStorage.getItem("personalisedList");
    return saved ? JSON.parse(saved) : [];
  });
  const [recordFound, setRecordFound] = useState(null);
  const [licenseNotes, setLicenseNotes] = useState([]);
  const [allNotes, setAllNotes] = useState([]);
  const [showAllNotes, setShowAllNotes] = useState(false);
  const [pastChecks, setPastChecks] = useState([]);
  const [showPastChecks, setShowPastChecks] = useState(false);
  const [showLogoutToast, setShowLogoutToast] = useState(false);

  // Assignment 2d: Persist user sign-in
  useEffect(() => {
    if (loggedInSession && Object.keys(loggedInSession).length > 0) {
      localStorage.setItem("loggedInSession", JSON.stringify(loggedInSession));
    } else {
      localStorage.removeItem("loggedInSession");
    }
  }, [loggedInSession]);

  useEffect(() => {
    if (personalisedList.length > 0) {
      localStorage.setItem("personalisedList", JSON.stringify(personalisedList));
    }
  }, [personalisedList]);

  useEffect(() => {
    const loadInitialData = async () => {
      if (loggedInSession && personalisedList.length === 0) {
        try {
          const eateriesByEid = await getPersonalizedList(loggedInSession['eid']);
          setPersonalisedList(eateriesByEid.eateries || []);
        } catch (error) {
          console.error("Error loading personalized list:", error);
        }
      }
    };
    loadInitialData();
  }, [loggedInSession]);

  const handleLogout = () => {
    setLoggedInSession({});
    setPersonalisedList([]);
    setRecordFound(null);
    setSearchMessage("");
    setLicenseNotes([]);
    localStorage.removeItem("loggedInSession");
    localStorage.removeItem("personalisedList");
    setShowLogoutToast(true);
  };

  // Assignment 1a: Please look at src/components/LoginForm.jsx

  // Assignment 1b: Please look at src/components/SearchEatery.jsx

  const handleSearchSuccess = async (eatery) => {
    setRecordFound(eatery);
    await addPastCheck(eatery.license_no, loggedInSession['eid'], eatery.eatery_name);
    const notes = await getLicenseNotesByEmployee(eatery.license_no, loggedInSession['eid']);
    setLicenseNotes(notes);
  };

  const handleViewAllNotes = async () => {
    try {
      const notes = await getEmployeeNotes(loggedInSession['eid']);
      setAllNotes(notes);
      setShowAllNotes(true);
    } catch (error) {
      console.error("Error fetching all notes:", error);
    }
  };

  const handleViewPastChecks = async () => {
    try {
      const checks = await getEmployeePastChecks(loggedInSession['eid']);
      setPastChecks(checks);
      setShowPastChecks(true);
    } catch (error) {
      console.error("Error fetching past checks:", error);
    }
  };

  return (
    <>
      <h1>Spot Checker Verify Eatery</h1>
      <br />
      {!loggedInSession || Object.keys(loggedInSession).length === 0 ? (
        <Card>
          {/* 
          Assignment 1a: Create login form
          <Card.Body></Card.Body>
        */}
          <Card.Body>
            <LoginForm 
              onLoginSuccess={(session, eateries) => {
                setLoggedInSession(session);
                setPersonalisedList(eateries);
              }}
            />
          </Card.Body>
        </Card>
      ) : (
        <Card>
          {/* 
          Assignment 1b: Create form for searching and displaying eatery list
          <Card.Body></Card.Body>
        */}
          <Card.Body>
            <SearchEatery 
              employeeId={loggedInSession['eid']}
              employeeName={loggedInSession['name']}
              personalisedList={personalisedList}
              onListUpdate={(eateries) => setPersonalisedList(eateries)}
              onSearchSuccess={handleSearchSuccess}
              onViewPastChecks={handleViewPastChecks}
              onViewAllNotes={handleViewAllNotes}
              onLogout={handleLogout}
            />
              
            {recordFound && (
              <Card className="mt-3" style={{padding: '5px'}}>
                <Card.Body>
                  <EateryDetails eatery={recordFound} />
                  <hr />
                  <Notes
                  licenseNo={recordFound.license_no}
                  employeeId={loggedInSession['eid']}
                  initialNotes={licenseNotes}
                  />
                </Card.Body>
              </Card>
            )}
          </Card.Body>
        </Card>
      )}

      <AllNotes
        show={showAllNotes}
        onHide={() => setShowAllNotes(false)}
        notes={allNotes}
      />

      <PastChecks
        show={showPastChecks}
        onHide={() => setShowPastChecks(false)}
        pastChecks={pastChecks}
      />

      <ToastContainer position="top-end" className="p-3">
        <Toast 
          show={showLogoutToast} 
          onClose={() => setShowLogoutToast(false)} 
          delay={3000} 
          autohide
          bg="success"
        >
          <Toast.Header>
            <strong className="me-auto">Logged Out</strong>
          </Toast.Header>
          <Toast.Body className="text-white">
            You have been successfully logged out.
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}

export default App;
