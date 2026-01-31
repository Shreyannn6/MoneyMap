from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from Configuration import Config
from Models import db
from routes import auth_bp

app = Flask(__name__)


app.config.from_object(Config)

# Initialize (MUST be here!)
CORS(app)
db.init_app(app)
app.register_blueprint(auth_bp)

with app.app_context():
    db.create_all()

@app.route("/")
@app.route("/home")
def home():
    return jsonify("Home page is running successfully....")
    


if __name__== "__main__":
    app.run(debug=True)