# 🚀 Frontend-Backend Connection Setup Guide

## ✅ What's Already Done

Your project already has excellent infrastructure:
- ✅ Express.js backend with SOS API endpoints
- ✅ Android app with Retrofit network layer
- ✅ Proper data models and API service interfaces
- ✅ Network security configuration for development
- ✅ Enhanced HomeActivity with location services

## 🔧 Setup Steps

### 1. **Backend Setup**

#### Install MongoDB (Choose one option):

**Option A: Local MongoDB**
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB service
3. Your `.env` file is already configured for local MongoDB

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create free account and cluster
3. Get connection string and update `Backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/resqgo?retryWrites=true&w=majority
   ```

#### Start Backend Server:
```bash
cd Backend
npm install
node server.js
```

#### Test Backend API:
```bash
cd Backend
node test-api.js
```

### 2. **Android App Setup**

#### Build and Run:
1. Open Android Studio
2. Open the `App` folder as a project
3. Sync Gradle files
4. Run on emulator or device

#### Important Notes:
- The app is configured to connect to `http://10.0.2.2:5000` (Android emulator localhost)
- For physical device testing, change `BASE_URL` in `ApiClient.kt` to your computer's IP address
- Location permissions will be requested when SOS button is pressed

### 3. **Testing the Connection**

#### Backend Test:
```bash
# Test API endpoints
curl -X GET http://localhost:5000/api/sos
curl -X POST http://localhost:5000/api/sos -H "Content-Type: application/json" -d '{"username":"test","location":"0,0","emergencyType":"TEST"}'
```

#### Android Test:
1. Run the Android app
2. Press the SOS button
3. Grant location permission
4. Check backend logs for incoming requests
5. Verify data is saved to MongoDB

## 🎯 API Endpoints

### GET /api/sos
- **Purpose**: Retrieve all SOS alerts
- **Response**: Array of SOS objects

### POST /api/sos
- **Purpose**: Create new SOS alert
- **Body**: `{ "username": "string", "location": "string", "emergencyType": "string" }`
- **Response**: Created SOS object with ID and timestamp

## 🔍 Troubleshooting

### Backend Issues:
- **MongoDB Connection Error**: Ensure MongoDB is running or Atlas connection string is correct
- **Port Already in Use**: Change PORT in `.env` file
- **CORS Issues**: Already configured in server.js

### Android Issues:
- **Network Security**: Cleartext traffic is allowed for localhost
- **Connection Refused**: Ensure backend is running on correct port
- **Location Permission**: Grant when prompted or check app settings

### Testing:
- Use `Backend/test-api.js` to verify backend functionality
- Check Android Studio logs for network errors
- Use browser developer tools to test API endpoints

## 📱 Features Implemented

- ✅ SOS alert creation with real location
- ✅ Location permission handling
- ✅ Network error handling with user feedback
- ✅ Unique user identification
- ✅ Real-time API communication
- ✅ Proper data models and serialization

## 🚀 Next Steps

1. **Start MongoDB** (local or Atlas)
2. **Run Backend**: `cd Backend && node server.js`
3. **Test API**: `node test-api.js`
4. **Run Android App** in Android Studio
5. **Test SOS Button** - should create alert in database

Your frontend and backend are now fully connected! 🎉




