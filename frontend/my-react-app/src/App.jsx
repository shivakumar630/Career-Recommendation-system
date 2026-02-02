import { useState } from "react";
import "./App.css";

function App() {
  const [skills, setSkills] = useState("");
  const [results, setResults] = useState([]);

  const fetchCareers = async () => {
    const skillsArray = skills.split(",").map(s => s.trim());

    const response = await fetch(
      "http://127.0.0.1:5000/api/recommend", // 🔥 BACKEND URL
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          skills: skillsArray
        })
      }
    );

    const data = await response.json();
    setResults(data.recommended_careers);
  };

  return (
    <div className="container">
      <h1>Career Recommendation Engine</h1>

      <textarea
        placeholder="Enter skills (comma separated)"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <button onClick={fetchCareers}>
        Get Recommendations
      </button>

      {results.length > 0 && (
        <ul>
          {results.map((career, index) => (
            <li key={index}>{career}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
