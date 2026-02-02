import { useState } from "react";

function SkillInput({ onSubmit }) {
  const [skills, setSkills] = useState("");

  const handleClick = () => {
    const skillArray = skills.split(",").map(s => s.trim());
    onSubmit(skillArray);
  };

  return (
    <>
      <textarea
        placeholder="Python, SQL, Linux"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />
      <button onClick={handleClick}>Get Recommendations</button>
    </>
  );
}

export default SkillInput;
