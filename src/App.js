import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import ProblemPage from "./pages/Problempage";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/problem/:id"
          element={<ProblemPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;