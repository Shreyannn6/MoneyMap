import secrets
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from Configuration import db
from Models.BaseTransactions import BaseTransactions

def generate_incomeID():
    timestamp_part = str(int(datetime.now().timestamp() * 1000))[-6:]
    random_digit = str(secrets.randbelow(10))
    return f"INC{timestamp_part}{random_digit}"

# def generate_expense_id():
#     timestamp_part = str(int(datetime.now().timestamp() * 1000))[-6:]
#     random_digit = str(secrets.randbelow(10))
#     return f"EXP{timestamp_part}{random_digit}"

class Income(BaseTransactions):
    __tablename__="Incomes"
    id=db.Column(db.String(10), primary_key=True,default=generate_incomeID)   
    type= db.Column(db.String(20), default="income", nullable=False) # default value income

    def __repr__(self):
        return f"<Income {self.id}> | {self.title} | {self.amount} | created by - UserID {self.userID}/{self.created_by}"
    
    def to_dict(self):
        return {
            'id': self.id,
            'userID': self.userID,
            'created_by': self.created_by,
            'title': self.title,
            'amount': self.amount,
            'description': self.description,
            'type': self.type,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }


    
