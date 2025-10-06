import './App.css';
import Sidebar from "./components/Sidebar/Sidebar";

function App() {
  return (
    <div>
      <Sidebar />
      <div style={{ marginLeft: "60px", padding: "20px" }}>
        <h2>Dashboard Content</h2>
        <p>This is the main content area.</p>
      </div>
    </div>
  );
}

export default App;
