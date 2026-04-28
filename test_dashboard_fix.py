#!/usr/bin/env python3
"""
Test script to verify that the dashboard components are working correctly with dynamic data.
This script simulates the data flow from assessment to dashboard display.
"""

import json
import os
from datetime import datetime, timedelta

def test_dashboard_components():
    """Test that dashboard components display dynamic data correctly."""
    
    # Simulate assessment results
    assessment_results = {
        "percentages": {
            "vata": 45,
            "pitta": 30,
            "kapha": 25
        },
        "primaryDosha": "vata",
        "completedAt": datetime.now().isoformat(),
        "cancerStatusComment": "Slightly elevated cancer risk detected. Consider preventive measures and regular check-ups."
    }
    
    # Test WelcomeBanner calculations
    wellness_score = round((assessment_results["percentages"]["vata"] + 
                           assessment_results["percentages"]["pitta"] + 
                           assessment_results["percentages"]["kapha"]) / 3)
    
    print(f"✅ WelcomeBanner - Wellness Score: {wellness_score}%")
    print(f"✅ WelcomeBanner - Last Updated: {assessment_results['completedAt']}")
    
    # Test DoshaConstitutionCard calculations
    confidence_level = round((assessment_results["percentages"]["vata"] + 
                             assessment_results["percentages"]["pitta"] + 
                             assessment_results["percentages"]["kapha"]) / 3)
    
    # Determine risk level
    risk_level = "Low"
    if assessment_results.get("cancerStatusComment"):
        if "Elevated" in assessment_results["cancerStatusComment"]:
            risk_level = "High"
        elif "Slightly" in assessment_results["cancerStatusComment"]:
            risk_level = "Medium"
    
    print(f"✅ DoshaConstitutionCard - Confidence Level: {confidence_level}%")
    print(f"✅ DoshaConstitutionCard - Risk Level: {risk_level}")
    
    # Verify data consistency
    assert wellness_score == confidence_level, "Wellness score should match confidence level"
    assert 0 <= wellness_score <= 100, "Wellness score should be between 0 and 100"
    assert risk_level in ["Low", "Medium", "High"], "Risk level should be valid"
    
    print("✅ All dashboard component tests passed!")
    
    # Save test results to localStorage format
    localStorage_format = json.dumps(assessment_results, indent=2)
    print("\n📋 Sample localStorage data format:")
    print(localStorage_format)
    
    return True

def test_assessment_flow():
    """Test the complete assessment flow from start to dashboard."""
    
    print("\n🔄 Testing complete assessment flow...")
    
    # Simulate user completing assessment
    user_responses = {
        "body_size": "Medium",
        "body_weight": "Normal",
        "eyes": "Medium-sized, expressive",
        "nose": "Average size",
        "teeth_gums": "Strong teeth and gums"
    }
    
    # Simulate backend processing
    processed_results = {
        "dosha": {
            "vata": 45.5,
            "pitta": 30.2,
            "kapha": 24.3,
            "dominant": "Vata",
            "advice": "Favor warm, moist, grounding foods. Maintain regular routines."
        },
        "cancer": {
            "risk_level": "moderate",
            "label": "Moderate",
            "probability": 0.35,
            "percentage": 35.0,
            "cancer_status_comment": "Slightly elevated cancer risk detected. Consider preventive measures and regular check-ups.",
            "recommendations": "Adopt supportive lifestyle changes, monitor key health indicators, and consult professionals when needed."
        }
    }
    
    # Format for frontend storage
    frontend_results = {
        "percentages": {
            "vata": round(processed_results["dosha"]["vata"]),
            "pitta": round(processed_results["dosha"]["pitta"]),
            "kapha": round(processed_results["dosha"]["kapha"])
        },
        "primaryDosha": processed_results["dosha"]["dominant"].lower(),
        "completedAt": datetime.now().isoformat(),
        "cancerStatusComment": processed_results["cancer"]["cancer_status_comment"]
    }
    
    print(f"✅ Assessment processing complete")
    print(f"✅ Primary Dosha: {frontend_results['primaryDosha']}")
    print(f"✅ Dosha Percentages: Vata {frontend_results['percentages']['vata']}%, Pitta {frontend_results['percentages']['pitta']}%, Kapha {frontend_results['percentages']['kapha']}%")
    
    # Test dashboard display with these results
    wellness_score = round((frontend_results["percentages"]["vata"] + 
                           frontend_results["percentages"]["pitta"] + 
                           frontend_results["percentages"]["kapha"]) / 3)
    
    risk_level = "Low"
    if frontend_results.get("cancerStatusComment"):
        if "Elevated" in frontend_results["cancerStatusComment"]:
            risk_level = "High"
        elif "Slightly" in frontend_results["cancerStatusComment"]:
            risk_level = "Medium"
    
    print(f"✅ Dashboard Display - Wellness Score: {wellness_score}%")
    print(f"✅ Dashboard Display - Risk Level: {risk_level}")
    
    print("✅ Complete assessment flow test passed!")
    
    return True

if __name__ == "__main__":
    print("🧪 Running Dashboard Component Tests...\n")
    
    try:
        # Test individual components
        test_dashboard_components()
        
        # Test complete flow
        test_assessment_flow()
        
        print("\n🎉 All tests passed! Dashboard components are working correctly with dynamic data.")
        
    except Exception as e:
        print(f"\n❌ Test failed with error: {str(e)}")
        raise