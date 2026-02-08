import secrets
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db=SQLAlchemy()

def generate_id():
    return secrets.token_urlsafe(12)[:16]

class User(db.Model):
    
    __tablename__="Users"

    id = db.Column(db.String(16), primary_key=True, default=generate_id)

    fullName=db.Column(db.String(50),nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False, index=True)

    password = db.Column(db.String(255), nullable=False)

    role = db.Column(
        db.Enum("User", "Admin", name="user_roles"),
        default="User",
        nullable=False
    )

    is_active = db.Column(db.Boolean, default=True,index=True)

    created_at = db.Column(db.DateTime(timezone=True),
        server_default=db.func.now())
    
    # class User(db.Model):
    
    # __tablename__="Users"

    # id = db.Column(db.String(16), primary_key=True, default=generate_id)

    # fullName=db.Column(db.String(50),nullable=False)

    # email = db.Column(db.String(120), unique=True, nullable=False, index=True)

    # password = db.Column(db.String(255), nullable=False)

    # role = db.Column(db.String(20), nullable=False, default="User")

    # is_active = db.Column(db.Boolean, default=True)

    # created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<User {self.fullName} | {self.email} | {self.role}>"
    
    def to_dict(self):
        """Convert user object to dictionary"""
        return {
            'id': self.id,
            'fullName': self.fullName,
            'email': self.email,
            'role': self.role,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

    def is_admin(self):
        """Check if user is admin"""
        return self.role == "Admin"