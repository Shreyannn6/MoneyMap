from flask import jsonify,Blueprint

home_bp=Blueprint("home",__name__)

@home_bp.route("/")
@home_bp.route("/home")
def homeRoute():
    return jsonify("Home page is running successfully....")