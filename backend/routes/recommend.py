from flask import Blueprint, request, jsonify
from services.recommender import recommend_careers

recommend_bp = Blueprint("recommend", __name__)

@recommend_bp.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()

    if not data or "skills" not in data:
        return jsonify({"error": "Skills are required"}), 400

    skills = data["skills"]
    return jsonify(recommend_careers(skills))
