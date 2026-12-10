import "./styles/token.css";
import "./styles/global.css";
import "./styles/fonts.css";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";
import Footer from "./components/Footer/Footer";

const App = () => (
  <>
    <div className="container">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:type/:id" element={<DetailsPage />} />
      </Routes>
    </div>
    <Footer />
  </>
);

export default App;
