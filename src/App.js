import { useState } from 'react';
import './App.css';
import About from './main_component/About.jsx';
import Home from './main_component/Home';
import Alert from './main_component/Alert.jsx';

export default function App() {
  const [homeStatus, setHomeStatus] = useState("active");
  const [aboutStatus, setAboutStatus] = useState("inactive");
  const activeHome = () => {
    setHomeStatus("active");
    setAboutStatus("inactive");
  }
  const activeAbout = () => {
    setHomeStatus("inactive");
    setAboutStatus("active");
  }
  const [alertMode, setAlertMode] = useState(null);
  const [alertMessage, setAlertMessage] = useState(null);

  const showAlert = (mode, message) => {
    setAlertMode(mode);
    setAlertMessage(message);
    setTimeout(() => {
      setAlertMode(null);
      setAlertMessage(null);
    }, 2000);
  }

    return (
      <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <div className="navbar-brand">
          TextUtils
        </div>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <div className="nav-link active" aria-current="page" onClick={activeHome}>
                Home
              </div>
            </li> 
            <li className="nav-item">
              <div className="nav-link" onClick={activeAbout}>
                About
              </div>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
    <Alert mode={alertMode} message = {alertMessage}/>
    <div className="main-body">
        <Home status={homeStatus} showAlert={showAlert}/>
        <About status={aboutStatus}/>
    </div>
    </>
  );
}