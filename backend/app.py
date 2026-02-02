from flask import Flask, jsonify
from flask_cors import CORS
from routes.recommend import recommend_bp

app = Flask(__name__)
CORS(app)

# Register blueprint WITH prefix
app.register_blueprint(recommend_bp, url_prefix="/api")

@app.route("/")
def home():
    return jsonify({
        "message": "Career Recommendation API is running",
        "endpoint": "/api/recommend",
        "method": "POST"
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
