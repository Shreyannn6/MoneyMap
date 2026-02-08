import secrets
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db=SQLAlchemy()

def generate_incomeID():
    timestamp_part = str(int(datetime.now().timestamp() * 1000))[-6:]
    random_digit = str(secrets.randbelow(10))
    return f"INC{timestamp_part}{random_digit}"

# def generate_expense_id():
#     timestamp_part = str(int(datetime.now().timestamp() * 1000))[-6:]
#     random_digit = str(secrets.randbelow(10))
#     return f"EXP{timestamp_part}{random_digit}"

class Income(db.Model):
    __tablename__="Income"

    id=db.Column(db.String(10), primary_key=True,default=generate_incomeID)

    userID = db.Column(db.String(16), nullable=False)

    title=db.Column(db.String(20),nullable=False)

    amount= db.Column(db.Float,nullable=False)

    description= db.Column(db.text,nullable=False)
    
    type= db.Column() # default value income
    
