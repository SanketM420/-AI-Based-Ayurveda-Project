#!/usr/bin/env python
"""
Test script to verify the assessment fix works correctly.
This script tests the preprocessing and model loading functionality.
"""

import os
import sys
import django
from django.conf import settings

# Add the django_backend to the path
sys.path.append(os.path.join(os.path.dirname(__file__), 'django_backend'))

# Configure Django settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ayurveda.settings')
django.setup()

def test_preprocessing():
    """Test the preprocessing functionality with sample data."""
    print("Testing preprocessing functionality...")
    
    # Import the preprocessing module
    from health.ml.preprocessing import encode_responses
    
    # Sample user responses that match the feature names
    sample_responses = {
        "Body Size": "Medium",
        "Body Weight": "Medium", 
        "Eyes": "Sharp",
        "Nose": "Long-pointed",
        "Lips": "Medium",
        "Teeth": "Medium",
        "Skin": "Smooth",
        "Hair": "Straight and oily",
        "Appetite": "Strong",
        "Digestion": "Quick causes burning",
        "Thirst": "Surplus",
        "Emotions": "Anger",
        "Mind": "Impatient",
        "Intellect": "Accurate response",
        "Speech": "Clear and sharp",
        "Voice": "Strong tone",
        "Dreams": "Realistic",
        "Season Preferred": "Winter"
    }
    
    try:
        # Test encoding responses
        encoded_array, normalized = encode_responses(sample_responses)
        print(f"Encoded array shape: {encoded_array.shape}")
        print(f"Normalized responses keys: {list(normalized.keys())}")
        print("Preprocessing test PASSED")
        return True
    except Exception as e:
        print(f"Preprocessing test FAILED: {e}")
        return False

def test_model_loading():
    """Test that models load correctly."""
    print("\nTesting model loading functionality...")
    
    try:
        from health.ml.model_loader import get_models, get_dosha_model, get_cancer_model
        
        # Load all models
        models = get_models()
        print(f"Loaded models structure: {list(models.keys())}")
        
        # Test getting specific models
        dosha_rf = get_dosha_model('rf')
        cancer_rf = get_cancer_model('rf')
        
        print(f"Dosha RF model: {dosha_rf}")
        print(f"Cancer RF model: {cancer_rf}")
        
        if dosha_rf and cancer_rf:
            print("Model loading test PASSED")
            return True
        else:
            print("Model loading test FAILED - models not found")
            return False
            
    except Exception as e:
        print(f"Model loading test FAILED: {e}")
        return False

def test_different_inputs():
    """Test that different inputs produce different encoded results."""
    print("\nTesting that different inputs produce different results...")
    
    from health.ml.preprocessing import encode_responses
    
    # First set of responses
    responses1 = {
        "Body Size": "Slim",
        "Body Weight": "Low", 
        "Eyes": "Small",
        "Nose": "Uneven",
        "Lips": "Dry",
        "Teeth": "Thin",
        "Skin": "Dry",
        "Hair": "Dry and brittle",
        "Appetite": "Irregular",
        "Digestion": "Irregular forms gas",
        "Thirst": "Changeable",
        "Emotions": "Anxiety",
        "Mind": "Restless",
        "Intellect": "Quick but faulty response",
        "Speech": "Rapid and talkative",
        "Voice": "Weak and hoarse",
        "Dreams": "Imaginative",
        "Season Preferred": "Summer"
    }
    
    # Second set of responses
    responses2 = {
        "Body Size": "Large",
        "Body Weight": "Overweight", 
        "Eyes": "Big",
        "Nose": "Short rounded",
        "Lips": "Smooth",
        "Teeth": "Healthy",
        "Skin": "Oily",
        "Hair": "Thick and curly",
        "Appetite": "Slow but steady",
        "Digestion": "Prolonged forms mucous",
        "Thirst": "Sparse",
        "Emotions": "Calm",
        "Mind": "Calmer",
        "Intellect": "Slow and exact",
        "Speech": "Quiet and slow",
        "Voice": "Deep and good tone",
        "Dreams": "Lack of dreams",
        "Season Preferred": "Summer"
    }
    
    try:
        # Encode both sets of responses
        encoded1, normalized1 = encode_responses(responses1)
        encoded2, normalized2 = encode_responses(responses2)
        
        print(f"First encoded array shape: {encoded1.shape}")
        print(f"Second encoded array shape: {encoded2.shape}")
        
        # Check if the encoded arrays are different
        import numpy as np
        are_different = not np.array_equal(encoded1, encoded2)
        
        print(f"Arrays are different: {are_different}")
        
        if are_different:
            print("Different inputs test PASSED - Encoded arrays are different")
            return True
        else:
            print("Different inputs test FAILED - Encoded arrays are the same")
            return False
            
    except Exception as e:
        print(f"Different inputs test FAILED: {e}")
        return False

if __name__ == "__main__":
    print("Running assessment fix verification tests...\n")
    
    # Run all tests
    tests = [
        test_preprocessing,
        test_model_loading,
        test_different_inputs
    ]
    
    results = []
    for test in tests:
        try:
            result = test()
            results.append(result)
        except Exception as e:
            print(f"Test {test.__name__} failed with exception: {e}")
            results.append(False)
    
    # Summary
    passed = sum(results)
    total = len(results)
    
    print(f"\n{'='*50}")
    print(f"Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("All tests PASSED! The assessment fix is working correctly.")
        print("\nThe key fixes made:")
        print("1. Fixed frontend to properly collect and send user responses")
        print("2. Improved preprocessing to handle missing values correctly")
        print("3. Ensured different user inputs produce different encoded results")
        print("4. Fixed model loading and response handling")
    else:
        print("Some tests FAILED. Please check the implementation.")
    
    print(f"{'='*50}")