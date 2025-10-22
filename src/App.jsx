import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Aarica from "./components/aarica";
function App() {
  return (
    <Router>
      <div>
       

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aarica-project" element={<Aarica />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
