"""
Dataset Generation Script for AI House Price Prediction Platform
Generates a realistic, high-volume real estate dataset with authentic market micro-economics.
"""

import os
import numpy as np
import pandas as pd

# Define location tiers and baseline price per square foot (in INR)
LOCATION_PROFILES = {
    "Jubilee Hills": {"base_rate": 12500, "avg_dist": 4.5, "tier": "Ultra-Luxury"},
    "Banjara Hills": {"base_rate": 11800, "avg_dist": 3.8, "tier": "Ultra-Luxury"},
    "Hitec City": {"base_rate": 9800, "avg_dist": 11.0, "tier": "Tech-Hub"},
    "Gachibowli": {"base_rate": 9200, "avg_dist": 13.5, "tier": "Tech-Hub"},
    "Madhapur": {"base_rate": 8900, "avg_dist": 9.5, "tier": "Tech-Hub"},
    "Financial District": {"base_rate": 8600, "avg_dist": 15.0, "tier": "Tech-Hub"},
    "Kondapur": {"base_rate": 7800, "avg_dist": 12.0, "tier": "Premium-Residential"},
    "Tellapur": {"base_rate": 6800, "avg_dist": 18.0, "tier": "Growth-Corridor"},
    "Manikonda": {"base_rate": 6400, "avg_dist": 10.5, "tier": "Residential"},
    "Kukatpally": {"base_rate": 5900, "avg_dist": 14.0, "tier": "Commercial-Hub"},
    "Nallagandla": {"base_rate": 6200, "avg_dist": 16.5, "tier": "Residential"},
    "Miyapur": {"base_rate": 5200, "avg_dist": 19.0, "tier": "Affordable-Residential"},
    "Begumpet": {"base_rate": 7500, "avg_dist": 2.5, "tier": "Central-City"},
    "Uppal": {"base_rate": 4800, "avg_dist": 15.0, "tier": "East-Zone"},
    "Bachupally": {"base_rate": 4600, "avg_dist": 21.0, "tier": "Growth-Corridor"}
}

FURNISHING_MULTIPLIER = {
    "Unfurnished": 1.00,
    "Semi-Furnished": 1.06,
    "Fully Furnished": 1.14
}

FACING_MULTIPLIER = {
    "East": 1.03,
    "North": 1.02,
    "West": 1.00,
    "South": 0.98
}


def generate_housing_dataset(n_samples: int = 6000, random_state: int = 42) -> pd.DataFrame:
    np.random.seed(random_state)
    locations = list(LOCATION_PROFILES.keys())
    
    # Random selection of locations with weights reflecting real market distribution
    loc_weights = [0.05, 0.05, 0.12, 0.12, 0.10, 0.09, 0.09, 0.08, 0.07, 0.06, 0.05, 0.05, 0.03, 0.02, 0.02]
    loc_weights = np.array(loc_weights) / sum(loc_weights)
    
    selected_locations = np.random.choice(locations, size=n_samples, p=loc_weights)
    
    # Area (sq ft) - Log-normal distribution skewed towards 1000-2500 sqft
    sqft_base = np.random.lognormal(mean=7.25, sigma=0.42, size=n_samples)
    square_feet = np.clip(sqft_base, 550, 6500).astype(int)
    
    # Bedrooms correlated with area
    bedrooms = []
    for sq in square_feet:
        if sq < 750:
            b = 1
        elif sq < 1300:
            b = np.random.choice([1, 2, 2, 2], p=[0.1, 0.5, 0.3, 0.1])
        elif sq < 2000:
            b = np.random.choice([2, 3, 3, 3], p=[0.15, 0.55, 0.25, 0.05])
        elif sq < 3200:
            b = np.random.choice([3, 4, 4], p=[0.3, 0.5, 0.2])
        elif sq < 4500:
            b = np.random.choice([4, 5], p=[0.6, 0.4])
        else:
            b = np.random.choice([5, 6], p=[0.7, 0.3])
        bedrooms.append(int(b))
    bedrooms = np.array(bedrooms)
    
    # Bathrooms: generally = bedrooms or bedrooms - 1, occasionally bedrooms + 1
    bathrooms = []
    for b in bedrooms:
        if b == 1:
            bath = 1
        elif b == 2:
            bath = np.random.choice([1, 2, 2], p=[0.1, 0.7, 0.2])
        elif b == 3:
            bath = np.random.choice([2, 3, 3, 4], p=[0.15, 0.65, 0.15, 0.05])
        elif b == 4:
            bath = np.random.choice([3, 4, 5], p=[0.15, 0.75, 0.10])
        else:
            bath = np.random.choice([b - 1, b, b + 1], p=[0.15, 0.75, 0.10])
        bathrooms.append(int(bath))
    bathrooms = np.array(bathrooms)
    
    # Property Age (0 to 30 years)
    property_age = np.random.exponential(scale=5.5, size=n_samples)
    property_age = np.clip(property_age, 0, 30).round(1)
    
    # Distance to city/central commercial district (km) based on location profile
    distance_to_city = []
    for loc in selected_locations:
        mean_d = LOCATION_PROFILES[loc]["avg_dist"]
        dist = np.random.normal(loc=mean_d, scale=1.8)
        dist = max(0.8, round(dist, 1))
        distance_to_city.append(dist)
    distance_to_city = np.array(distance_to_city)
    
    # Furnishing
    furnishing = np.random.choice(
        ["Unfurnished", "Semi-Furnished", "Fully Furnished"],
        size=n_samples,
        p=[0.30, 0.50, 0.20]
    )
    
    # Parking spaces (0 to 4)
    parking_spaces = []
    for sq in square_feet:
        if sq < 1000:
            p = np.random.choice([0, 1], p=[0.3, 0.7])
        elif sq < 2200:
            p = np.random.choice([1, 2], p=[0.6, 0.4])
        elif sq < 3500:
            p = np.random.choice([2, 3], p=[0.7, 0.3])
        else:
            p = np.random.choice([2, 3, 4], p=[0.2, 0.5, 0.3])
        parking_spaces.append(int(p))
    parking_spaces = np.array(parking_spaces)
    
    # Floor level and total floors
    total_floors = np.random.choice([4, 5, 9, 14, 20, 28, 35], size=n_samples, p=[0.1, 0.15, 0.25, 0.2, 0.15, 0.1, 0.05])
    floor_level = []
    for tf in total_floors:
        fl = np.random.randint(1, tf + 1)
        floor_level.append(int(fl))
    floor_level = np.array(floor_level)
    
    # Amenities score (1 to 10)
    amenities_score = np.random.choice(range(1, 11), size=n_samples, p=[0.05, 0.08, 0.12, 0.15, 0.20, 0.15, 0.10, 0.08, 0.05, 0.02])
    
    # Facing
    facing = np.random.choice(["East", "North", "West", "South"], size=n_samples, p=[0.38, 0.32, 0.18, 0.12])
    
    # Gated community (1: Yes, 0: No)
    gated_community = []
    for am in amenities_score:
        p_gated = min(0.95, 0.2 + (am / 10.0) * 0.75)
        gated_community.append(1 if np.random.rand() < p_gated else 0)
    gated_community = np.array(gated_community)
    
    # Calculate price based on real estate economics
    prices = []
    for i in range(n_samples):
        loc = selected_locations[i]
        sq = square_feet[i]
        bed = bedrooms[i]
        bath = bathrooms[i]
        age = property_age[i]
        dist = distance_to_city[i]
        furn = furnishing[i]
        park = parking_spaces[i]
        fl = floor_level[i]
        tf = total_floors[i]
        am = amenities_score[i]
        fac = facing[i]
        gated = gated_community[i]
        
        base_rate = LOCATION_PROFILES[loc]["base_rate"]
        
        # Base valuation from square footage
        base_val = sq * base_rate
        
        # Age depreciation: roughly 0.75% per year, capped at 25% max depreciation
        age_factor = max(0.75, 1.0 - (0.0075 * age))
        
        # Distance penalty/reward relative to baseline
        dist_factor = max(0.70, 1.0 - 0.012 * (dist - 5.0))
        
        # Room balance factor (penalize mismatch e.g., 3000 sqft with 1 bed)
        expected_beds = max(1.0, sq / 650.0)
        bed_ratio = min(1.15, max(0.85, 1.0 + 0.03 * (bed - expected_beds)))
        
        # Bathroom ratio
        bath_factor = 1.0 + 0.015 * (bath - bed * 0.8)
        
        # Amenities & Gated bonus
        amenity_factor = 1.0 + (am - 5) * 0.018 + (0.04 if gated == 1 else 0.0)
        
        # Floor level advantage: high floors in high-rise buildings get view premium
        if tf >= 10 and fl >= 8:
            floor_factor = 1.0 + min(0.08, (fl / tf) * 0.07)
        else:
            floor_factor = 1.0
            
        # Parking addition (approx ₹2.5L per spot)
        parking_val = park * 250000
        
        # Furnishing & Facing multipliers
        furn_mult = FURNISHING_MULTIPLIER[furn]
        fac_mult = FACING_MULTIPLIER[fac]
        
        # Aggregate calculated price
        calc_price = (
            base_val * age_factor * dist_factor * bed_ratio * bath_factor *
            amenity_factor * floor_factor * furn_mult * fac_mult
        ) + parking_val
        
        # Real-world realistic market variance / noise (+- 3.5%)
        noise = np.random.normal(0, 0.035 * calc_price)
        final_price = max(1500000, calc_price + noise)
        
        # Round price to nearest thousand
        prices.append(round(final_price, -3))
        
    df = pd.DataFrame({
        "square_feet": square_feet,
        "bedrooms": bedrooms,
        "bathrooms": bathrooms,
        "property_age": property_age,
        "distance_to_city": distance_to_city,
        "location": selected_locations,
        "furnishing_status": furnishing,
        "parking_spaces": parking_spaces,
        "floor_level": floor_level,
        "total_floors": total_floors,
        "amenities_score": amenities_score,
        "facing": facing,
        "gated_community": gated_community,
        "price": prices
    })
    
    return df


if __name__ == "__main__":
    current_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(current_dir, "house_data.csv")
    df = generate_housing_dataset(n_samples=7500, random_state=42)
    df.to_csv(output_path, index=False)
    print(f"Generated {len(df)} housing records successfully at: {output_path}")
    print(df.head())
    print("\nSummary Statistics:")
    print(df.describe())
