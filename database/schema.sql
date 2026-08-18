-- Schema Definition for AI House Price Prediction Platform

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Predictions Table
CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NULL,
    square_feet INTEGER NOT NULL,
    bedrooms INTEGER NOT NULL,
    bathrooms INTEGER NOT NULL,
    property_age FLOAT NOT NULL,
    distance_to_city FLOAT NOT NULL,
    location VARCHAR(100) NOT NULL,
    furnishing_status VARCHAR(50) DEFAULT 'Semi-Furnished',
    parking_spaces INTEGER DEFAULT 1,
    floor_level INTEGER DEFAULT 4,
    total_floors INTEGER DEFAULT 14,
    amenities_score INTEGER DEFAULT 7,
    facing VARCHAR(20) DEFAULT 'East',
    gated_community INTEGER DEFAULT 1,
    predicted_price FLOAT NOT NULL,
    confidence_score FLOAT NOT NULL,
    price_low FLOAT NOT NULL,
    price_high FLOAT NOT NULL,
    market_gauge_position VARCHAR(50),
    explainability_json TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 3. User Activity Table
CREATE TABLE IF NOT EXISTS user_activity (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NULL,
    activity VARCHAR(255) NOT NULL,
    metadata_json TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Indexing for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_predictions_user ON predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_predictions_created ON predictions(created_at);
