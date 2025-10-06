import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import AdvertiserIndex from './components/MainPages/Advertisers';

const advertisers = [
  {
    name: "Adidas Pakistan",
    industry: "Sportswear",
    budget: "$50,000",
    status: "Active",
    email: "contact@adidas.pk",
    country: "Pakistan",
  },
  {
    name: "Nestlé",
    industry: "Food & Beverages",
    budget: "$120,000",
    status: "Pending",
    email: "info@nestle.com",
    country: "Switzerland",
  },
];

function App() {
  return (
    <Router>
      <div>
      <Sidebar />
      <div style={{ marginLeft: "60px", padding: "20px" }}>
        <Routes>
          <Route path='/advertisers' element={<AdvertiserIndex advertisers={advertisers} />}/>
        </Routes>
      </div>
    </div>
    </Router>
  );
}

export default App;
