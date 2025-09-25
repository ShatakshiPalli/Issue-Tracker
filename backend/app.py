from flask import Flask,jsonify
from flask_cors import CORS
from routes.issues import issues_bp

app = Flask(__name__)
CORS(app)


app.register_blueprint(issues_bp)

@app.route('/')
def home():
    return jsonify({
        'message': 'Issue Tracker API',
        'version': '1.0.0',
        'endpoints': {
            'health': '/health',
            'issues': '/issues',
            'single_issue': '/issues/<id>'
        }
    })

if __name__ == '__main__':
    print("Starting Issue Tracker Backend...")
    print("API will be available at: http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)