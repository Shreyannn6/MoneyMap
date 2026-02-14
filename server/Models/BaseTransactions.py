import secrets
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from Configuration import db

class BaseTransactions(db.Model):
    __abstract__ = True

    id=db.Column(db.String(10), primary_key=True)
    title=db.Column(db.String(100),nullable=False)
    amount= db.Column(db.Float,nullable=False)
    description= db.Column(db.Text,nullable=False)
    created_by=db.Column(db.String(50),nullable=False)
    userID = db.Column(
    db.String(16),
    db.ForeignKey("Users.id"),
    nullable=False
    )
    created_at = db.Column(
        db.DateTime(timezone=True),
        server_default=db.func.now()
    )
    
    updated_at = db.Column(
        db.DateTime(timezone=True),
        server_default=db.func.now(),
        onupdate=db.func.now()
    )