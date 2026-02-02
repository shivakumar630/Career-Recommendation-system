import { useState } from "react";
import Header from "../components/Header";
import SkillInput from "../components/SkillInput";
import RecommendationList from "../components/RecommendationList";
import { getRecommendations } from "../services/api";

function Home() {
  const [results, setResults] = useState([]);

  const handleSubmit = async (skills) => {
    const data = await getRecommendations(skills);
    setResults(data);
  };

  return (
    <div className="container">
      <Header />
      <SkillInput onSubmit={handleSubmit} />
      <RecommendationList results={results} />
    </div>
  );
}

export default Home;
