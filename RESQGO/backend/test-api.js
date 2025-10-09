// Simple test script to verify backend API
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testAPI() {
    try {
        console.log('🧪 Testing Backend API...\n');
        
        // Test 1: Get all SOS alerts
        console.log('1. Testing GET /api/sos...');
        const getResponse = await axios.get(`${BASE_URL}/api/sos`);
        console.log('✅ GET request successful');
        console.log('Response:', getResponse.data);
        console.log('');
        
        // Test 2: Create a new SOS alert
        console.log('2. Testing POST /api/sos...');
        const postData = {
            username: 'test_user',
            location: '40.7128,-74.0060',
            emergencyType: 'TEST'
        };
        
        const postResponse = await axios.post(`${BASE_URL}/api/sos`, postData);
        console.log('✅ POST request successful');
        console.log('Created SOS:', postResponse.data);
        console.log('');
        
        // Test 3: Get all SOS alerts again to see the new one
        console.log('3. Testing GET /api/sos again...');
        const getResponse2 = await axios.get(`${BASE_URL}/api/sos`);
        console.log('✅ GET request successful');
        console.log('All SOS alerts:', getResponse2.data);
        
        console.log('\n🎉 All tests passed! Backend is working correctly.');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log('💡 Make sure your backend server is running on port 5000');
        }
    }
}

testAPI();




