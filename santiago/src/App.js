import logo from "./idpic.jpg";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="portfolio-card">
        <img src={logo} alt="Profile" className="profile-pic" />

        <h1>Jeanna Franchesca Santiago</h1>

        <h3>Address</h3>
        <p>Sta Ana, Manila, Philippines</p>

        <h3>Age</h3>
        <p>20 yrs old</p>

        <h3>About Me</h3>
        <p>
          Hello! I am Jeanna Santiago, a passionate student who enjoys learning
          web development and designing creative projects. I love exploring new
          technologies, improving my programming skills, and creating beautiful
          and user-friendly websites.
        </p>
      </div>
    </div>
  );
}

export default App;