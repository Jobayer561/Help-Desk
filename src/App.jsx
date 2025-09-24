import "./App.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import IssuesManagement from "./Components/IssuesManagement";
import { Suspense } from "react";
const fetchIssues  = async ()=>{
  const res = await fetch("/public/data.json");
  return res.json();
}
function App() {
  const fetchPromise = fetchIssues();
  return (
    <div>
      <Navbar />
      <Suspense fallback={<p>Loading...</p>}>
        <IssuesManagement fetchPromise={fetchPromise} />
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
