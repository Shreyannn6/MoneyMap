from flask import Blueprint, request, jsonify
from Models import User
from Configuration import db
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token
from utilities import validate_email,validate_name,validate_password


auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

# Registration route
@auth_bp.route("/register",methods=["GET","POST"])
def register():
    try:
        data=request.get_json()

        if not data:
            return jsonify({
                'success': False,
                'message': 'No data provided'
            }), 400
        
        fullName = data.get('fullName', '').strip()
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        if not fullName or not email or not password:
            return jsonify({
                "success":False,
                "message":"Name, email and password are required..."
            }),400


        if not validate_name(fullName):
            return jsonify({
                "success":False,
                "message":"Name must be between 2 to 50 characters..."
            }),400
        
        if not validate_email(email):
            return jsonify({
                "success":False,
                "message":"Please enter a valid email address..."
            }),400
        
        if not validate_password(password):
            return jsonify({
                "success":False,
                "message":"Password must be between 8 to 15 characters with at least one uppercase, one lowercase and one digit..."
            }),400

        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            if existing_user.fullName != fullName:
                return jsonify({
                "success":False,
                "message":"User already exists with same email address but different name..."
                }),409
            return jsonify({
                "success":False,
                "message":"User already exists with same email address..."
            }),409
        
        hashedPassword=generate_password_hash(password)

        newUser = User(
            fullName=fullName,
            email=email,
            password=hashedPassword,
            role="User",
            is_active=True
        )

        # Add to database
        db.session.add(newUser)
        db.session.commit()

        return jsonify({
            'success': True,
            'message': 'User registered successfully',
            'user': newUser.to_dict()
        }), 201

    except Exception as e:
        db.session.rollback()
        print(f"The error is : {str(e)}")
        return jsonify({
            'success': False,
            'message': 'An error occurred during registration...'
        }), 500
    

# Login Route
@auth_bp.route("/login",methods=["GET","POST"])
def login():
    try:
        data=request.get_json()

        if not data:
            return jsonify({"success":False,"message":"No data has been provided..."}),400
        
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        if not email or not password:
            return jsonify({"success":False,"message":"Email and password has not been provided..."}),400

        # Finding user by email
        existingUser = User.query.filter_by(email=data["email"]).first()


        if not existingUser:
            return jsonify({"success":False,"message":"You have not been registered..."}),401
        
        if not existingUser.is_active:
            return jsonify({"success":False,"message":"Account deactivated!!! Registered user has not been..."}),400
        
        if not check_password_hash(existingUser.password,password):
            return jsonify({"success":False,"message":"Incorrect password..."}),400
        
        access_token = create_access_token(
        identity=existingUser.id,
        additional_claims={"fullName": existingUser.fullName}
        )


        return jsonify({
            "success": True,
            "message": "User has been logged in successfully...",
            "access_token": access_token
        }), 200
    
    except Exception as error:
        print(f"The error is : {str(error)}")
        return jsonify({"success":False,"message":"An error has occured..."}),500