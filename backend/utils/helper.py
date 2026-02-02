def normalize(skills):
    return [skill.lower().strip() for skill in skills if skill.strip()]
