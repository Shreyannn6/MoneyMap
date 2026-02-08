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

# Create tables
with app.app_context():
    db.create_all()
    print("✓ Database tables created!")
    
    # Debug: Check if tables exist
    from sqlalchemy import inspect
    inspector = inspect(db.engine)
    tables = inspector.get_table_names()
    print(f"✓ Tables in database: {tables}")

@app.route("/")
@app.route("/home")
def home():
    return jsonify("Home page is running successfully....")
    


if __name__== "__main__":
    app.run(debug=True)