import "./App.css";
import { Hero } from "./components/Hero";
import { Display } from "./components/Display";
import { MovieCard } from "./components/MovieCard";

function App() {
  return (
    <div className="wrapper">
      {/* Hero Section */}
      <Hero />
      {/* Display Section */}
      <Display />
      {/*  */}
    </div>
  );
}

export default App;
