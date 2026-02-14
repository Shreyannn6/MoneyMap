from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from Configuration import Config,db
from routes import auth_bp
from  routes import income_bp,home_bp
from sqlalchemy import inspect
from Models import *
from flask_jwt_extended import JWTManager

app = Flask(__name__)


app.config.from_object(Config)

# Initialize (MUST be here!)
CORS(app)
db.init_app(app)
jwt=JWTManager(app)
app.register_blueprint(auth_bp)
app.register_blueprint(income_bp)
app.register_blueprint(home_bp)

# Create tables
with app.app_context():
    db.create_all()
    print("✓ Database tables created!")
    
    # Debug: Check if tables exist
    
    inspector = inspect(db.engine)
    tables = inspector.get_table_names()
    print(f"✓ Tables in database: {tables}")
  
if __name__== "__main__":
    app.run(debug=True)