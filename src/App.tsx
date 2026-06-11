import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import SpinPage from "./pages/SpinPage";
import { useSounds } from "./hooks/useSounds";
import "./index.css";
import "./spin-styles.css"; // add this import to your src/ folder

export default function App() {
  const sounds = useSounds();

  return (
    <div className="app-shell">
      <Navbar muted={sounds.muted} onToggleMute={sounds.toggleMute} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/spin" element={<SpinPage sounds={sounds} />} />
      </Routes>
    </div>
  );
}
