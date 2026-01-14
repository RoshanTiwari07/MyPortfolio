"""
Simple test script to verify the FastAPI backend works correctly.
Run this after starting the backend with: python main.py
"""

import requests
import json
import time

BASE_URL = "http://localhost:8080"

def test_health():
    """Test the health endpoint"""
    print("\n🔍 Testing /api/health endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/api/health")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"
        print("✅ Health check passed!")
        return True
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False

def test_metrics():
    """Test the metrics endpoint"""
    print("\n🔍 Testing /api/metrics endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/api/metrics")
        print(f"Status Code: {response.status_code}")
        data = response.json()
        print(f"Response: {json.dumps(data, indent=2)}")
        assert response.status_code == 200
        assert "system" in data
        assert "application" in data
        assert "infrastructure" in data
        print("✅ Metrics endpoint passed!")
        return True
    except Exception as e:
        print(f"❌ Metrics endpoint failed: {e}")
        return False

def test_contact_valid():
    """Test the contact endpoint with valid data"""
    print("\n🔍 Testing /api/contact endpoint with valid data...")
    try:
        payload = {
            "name": "Test User",
            "email": "test@example.com",
            "message": "This is a test message from the test script."
        }
        response = requests.post(
            f"{BASE_URL}/api/contact",
            json=payload,
            headers={"Content-Type": "application/json"}
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        assert response.status_code == 200
        assert response.json()["status"] == "delivered"
        print("✅ Contact endpoint (valid data) passed!")
        return True
    except Exception as e:
        print(f"❌ Contact endpoint (valid data) failed: {e}")
        return False

def test_contact_invalid():
    """Test the contact endpoint with invalid data"""
    print("\n🔍 Testing /api/contact endpoint with invalid data...")
    try:
        payload = {
            "name": "A",  # Too short
            "email": "invalid-email",  # Invalid email
            "message": "Short"  # Too short
        }
        response = requests.post(
            f"{BASE_URL}/api/contact",
            json=payload,
            headers={"Content-Type": "application/json"}
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        assert response.status_code == 422  # Validation error
        print("✅ Contact endpoint (invalid data) passed!")
        return True
    except Exception as e:
        print(f"❌ Contact endpoint (invalid data) failed: {e}")
        return False

def test_rate_limiting():
    """Test rate limiting on contact endpoint"""
    print("\n🔍 Testing rate limiting (5 requests/minute)...")
    try:
        payload = {
            "name": "Rate Test",
            "email": "rate@example.com",
            "message": "Testing rate limiting functionality."
        }
        
        # Send 6 requests quickly
        for i in range(6):
            response = requests.post(
                f"{BASE_URL}/api/contact",
                json=payload,
                headers={"Content-Type": "application/json"}
            )
            print(f"Request {i+1}: Status {response.status_code}")
            
            if i < 5:
                assert response.status_code == 200, f"Request {i+1} should succeed"
            else:
                assert response.status_code == 429, "Request 6 should be rate limited"
                print(f"Rate limit response: {json.dumps(response.json(), indent=2)}")
        
        print("✅ Rate limiting test passed!")
        return True
    except Exception as e:
        print(f"❌ Rate limiting test failed: {e}")
        return False

def test_cors():
    """Test CORS headers"""
    print("\n🔍 Testing CORS headers...")
    try:
        response = requests.options(
            f"{BASE_URL}/api/health",
            headers={"Origin": "http://localhost:3000"}
        )
        print(f"Status Code: {response.status_code}")
        print(f"CORS Headers: {dict(response.headers)}")
        assert "access-control-allow-origin" in response.headers
        print("✅ CORS test passed!")
        return True
    except Exception as e:
        print(f"❌ CORS test failed: {e}")
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("🚀 FastAPI Backend Test Suite")
    print("=" * 60)
    print("\nMake sure the backend is running: python main.py")
    print("Waiting 2 seconds for you to start it if needed...")
    time.sleep(2)
    
    results = []
    results.append(("Health Check", test_health()))
    results.append(("Metrics", test_metrics()))
    results.append(("Contact (Valid)", test_contact_valid()))
    results.append(("Contact (Invalid)", test_contact_invalid()))
    results.append(("Rate Limiting", test_rate_limiting()))
    results.append(("CORS", test_cors()))
    
    print("\n" + "=" * 60)
    print("📊 Test Results Summary")
    print("=" * 60)
    
    for test_name, passed in results:
        status = "✅ PASSED" if passed else "❌ FAILED"
        print(f"{test_name:.<40} {status}")
    
    total = len(results)
    passed = sum(1 for _, p in results if p)
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 All tests passed! Backend is working correctly!")
    else:
        print(f"\n⚠️  {total - passed} test(s) failed. Please check the errors above.")
