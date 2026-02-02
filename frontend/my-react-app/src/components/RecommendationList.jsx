function RecommendationList({ results }) {
  return (
    <div className="results">
      {results.map((item, index) => (
        <div className="result-card" key={index}>
          <div className="career-name">{item.career}</div>
          <div className="match-score">Match: {item.match}%</div>
        </div>
      ))}
    </div>
  );
}

export default RecommendationList;
