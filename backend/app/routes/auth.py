"""
Authentication Routes
"""

from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.user_activity import UserActivity
from app.models.prediction import Prediction
from app.schemas.auth import UserRegister, UserLogin, UserOut, TokenResponse
from app.auth.security import hash_password, verify_password, create_access_token
from app.auth.dependencies import get_current_user

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(user_in: UserRegister, db: Session = Depends(get_db)):
    """Registers a new user account with duplicate email validation and password hashing."""
    existing_user = db.query(User).filter(User.email == user_in.email.lower().strip()).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists. Please login."
        )
        
    hashed_pwd = hash_password(user_in.password)
    user = User(
        name=user_in.name.strip(),
        email=user_in.email.lower().strip(),
        password_hash=hashed_pwd,
        role="user",
        created_at=datetime.utcnow(),
        last_login=datetime.utcnow()
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    
    # Log registration activity
    activity = UserActivity(
        user_id=user.id,
        activity="Account registered successfully"
    )
    db.add(activity)
    db.commit()
    
    token = create_access_token({"sub": str(user.id), "email": user.email, "role": user.role})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/login", response_model=TokenResponse)
def login(login_in: UserLogin, db: Session = Depends(get_db)):
    """Authenticates user with email & password, returns JWT token."""
    user = db.query(User).filter(User.email == login_in.email.lower().strip()).first()
    if not user or not verify_password(login_in.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please check your credentials."
        )
        
    user.last_login = datetime.utcnow()
    activity = UserActivity(
        user_id=user.id,
        activity="User logged in"
    )
    db.add(activity)
    db.commit()
    db.refresh(user)
    
    token = create_access_token({"sub": str(user.id), "email": user.email, "role": user.role})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/demo-login", response_model=TokenResponse)
def demo_login(db: Session = Depends(get_db)):
    """1-Click Instant Demo Account Login for evaluators and demonstration."""
    demo_email = "demo.investor@houseprice.ai"
    user = db.query(User).filter(User.email == demo_email).first()
    if not user:
        user = User(
            name="Alexander Vance (Demo Investor)",
            email=demo_email,
            password_hash=hash_password("DemoPassword2026!"),
            role="user",
            created_at=datetime.utcnow(),
            last_login=datetime.utcnow()
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        
        # Seed initial realistic prediction history for demo user
        from app.services.prediction_service import prediction_service
        from app.schemas.prediction import PredictionInput
        
        demo_properties = [
            PredictionInput(square_feet=1850, bedrooms=3, bathrooms=3, property_age=2.0, distance_to_city=8.5, location="Hitec City", furnishing_status="Fully Furnished", amenities_score=9),
            PredictionInput(square_feet=2400, bedrooms=4, bathrooms=4, property_age=1.5, distance_to_city=4.0, location="Jubilee Hills", furnishing_status="Fully Furnished", amenities_score=10),
            PredictionInput(square_feet=1350, bedrooms=2, bathrooms=2, property_age=4.0, distance_to_city=12.0, location="Gachibowli", furnishing_status="Semi-Furnished", amenities_score=7),
            PredictionInput(square_feet=1100, bedrooms=2, bathrooms=2, property_age=6.0, distance_to_city=15.0, location="Kondapur", furnishing_status="Semi-Furnished", amenities_score=6),
            PredictionInput(square_feet=950, bedrooms=2, bathrooms=1, property_age=8.0, distance_to_city=18.0, location="Miyapur", furnishing_status="Unfurnished", amenities_score=5),
        ]
        for p in demo_properties:
            prediction_service.predict_and_save(p, db=db, user_id=user.id)
            
    else:
        user.last_login = datetime.utcnow()
        db.commit()
        db.refresh(user)
        
    token = create_access_token({"sub": str(user.id), "email": user.email, "role": user.role})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.get("/me")
def get_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Returns profile information and user statistics."""
    total_preds = db.query(Prediction).filter(Prediction.user_id == current_user.id).count()
    return {
        "user": UserOut.model_validate(current_user),
        "total_predictions": total_preds
    }


@router.post("/logout")
def logout(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Signs out user and logs activity."""
    activity = UserActivity(user_id=current_user.id, activity="User signed out")
    db.add(activity)
    db.commit()
    return {"message": "Successfully signed out."}
