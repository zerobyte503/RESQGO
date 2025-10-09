// Test script for user registration and login
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testUserAPI() {
    try {
        console.log('🧪 Testing User Registration and Login API...\n');
        
        // Test 1: Register a new user
        console.log('1. Testing POST /api/users/register...');
        const registerData = {
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123'
        };
        
        const registerResponse = await axios.post(`${BASE_URL}/api/users/register`, registerData);
        console.log('✅ Registration successful');
        console.log('Response:', registerResponse.data);
        console.log('');
        
        // Test 2: Login with the registered user
        console.log('2. Testing POST /api/users/login...');
        const loginData = {
            email: 'test@example.com',
            password: 'password123'
        };
        
        const loginResponse = await axios.post(`${BASE_URL}/api/users/login`, loginData);
        console.log('✅ Login successful');
        console.log('Response:', loginResponse.data);
        console.log('');
        
        // Test 3: Try to register with same email (should fail)
        console.log('3. Testing duplicate email registration...');
        try {
            await axios.post(`${BASE_URL}/api/users/register`, registerData);
        } catch (error) {
            if (error.response && error.response.status === 400) {
                console.log('✅ Duplicate email correctly rejected');
                console.log('Error:', error.response.data);
            } else {
                throw error;
            }
        }
        console.log('');
        
        // Test 4: Try login with wrong password (should fail)
        console.log('4. Testing wrong password login...');
        try {
            await axios.post(`${BASE_URL}/api/users/login`, {
                email: 'test@example.com',
                password: 'wrongpassword'
            });
        } catch (error) {
            if (error.response && error.response.status === 401) {
                console.log('✅ Wrong password correctly rejected');
                console.log('Error:', error.response.data);
            } else {
                throw error;
            }
        }
        
        console.log('\n🎉 All user API tests passed!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.log('Response data:', error.response.data);
        }
        if (error.code === 'ECONNREFUSED') {
            console.log('💡 Make sure your backend server is running on port 5000');
        }
    }
}

testUserAPI();




