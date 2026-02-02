def recommend_careers(skills):
    career_map = {
        "Python": ["Backend Developer", "Data Scientist"],
        "SQL": ["Database Administrator", "Data Analyst"],
        "HTML": ["Frontend Developer"],
        "CSS": ["UI Developer"],
        "JavaScript": ["Full Stack Developer"],
        "Linux": ["DevOps Engineer"]
    }

    recommendations = set()

    for skill in skills:
        if skill in career_map:
            recommendations.update(career_map[skill])

    return list(recommendations)
