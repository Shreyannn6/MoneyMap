from flask import Blueprint, request, jsonify
from Models import User,Income
from Configuration import db
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt


income_bp=Blueprint("income",__name__,url_prefix="/api/income")

@income_bp.route("/register-income",methods=["POST"])
@jwt_required()
def register_income():

    data=request.get_json()

    user=User.query.filter_by(id=id).first()

    userID = get_jwt_identity()
    claims = get_jwt()
    fullName = claims["fullName"]

    newIncome=Income(
        userID=userID,
        created_by=fullName,
        title=data.get('title'),
        amount=data.get('amount'),
        description=data.get('description'),
        type="income"
    )

    db.session.add(newIncome)
    db.session.commit()

    return jsonify({
        'success': True,
        'income': newIncome.to_dict()
    }), 201
