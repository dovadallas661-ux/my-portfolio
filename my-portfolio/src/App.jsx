import myImage from "./assets/my.jpeg";
import "./App.css";

function App() {
  return (
    <div className="App">

      <img
        src={myImage}
        alt="Uchenna Emmanuel"
        width="500"
        className="profile-image"
      />

      <div className="profile-name">
        <h1>OBIKODI UCHENNA EMMANUEL</h1>
      </div>

      <a
        href="https://github.com/dovadallas661-ux"
        target="_blank"
        rel="noreferrer"
        className="github-link"
      >
        My GitHub Profile
      </a>

    </div>
  );
}

export default App;