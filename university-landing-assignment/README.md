# University Landing Pages Assignment

This project consists of two responsive landing pages for private universities with lead form integration, API endpoints, and Pipedream workflow integration.

## 📋 Project Structure

```
university-landing-assignment/
├── backend/
│   ├── index.js          # Express server with API endpoints
│   └── package.json      # Backend dependencies
├── frontend/
│   ├── index.html        # Home page with university links
│   ├── university1.html  # Premier Tech University landing page
│   ├── university2.html  # Global Business University landing page
│   ├── styles.css        # Responsive CSS styles
│   └── script.js         # JavaScript for form handling and modals
└── README.md            # This file
```

## ✨ Features

### Landing Pages (LP-1 & LP-2)
- ✅ University information (Overview, Courses, Fees, Placements, Facilities)
- ✅ CTAs: "Check Course-wise Fees", "Download Brochure", "Apply Now"
- ✅ Lead Form with all required fields
- ✅ Responsive design (Mobile & Desktop)
- ✅ Modal for course-wise fees with dynamic API data
- ✅ AJAX form submission to Pipedream endpoint
- ✅ Success/Error messages without page refresh

### API Endpoints
- ✅ `/api/simple` - Simple JSON response
- ✅ `/api/nested` - Nested JSON response
- ✅ `/api/courses/fees` - Course fees data (supports university1 & university2)
- ✅ `/api/health` - Health check endpoint

### Lead Form Fields
- ✅ Full Name
- ✅ Email
- ✅ Phone Number (10-digit, India validation)
- ✅ State
- ✅ Course Interested
- ✅ Intake Year
- ✅ Consent Checkbox

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Pipedream account (for webhook integration)

### Local Development

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Start the Backend Server**
   ```bash
   npm start
   # Server will run on http://localhost:3000
   ```

3. **Access the Landing Pages**
   - Home: http://localhost:3000/
   - University 1: http://localhost:3000/university1
   - University 2: http://localhost:3000/university2

### API Endpoints
- Simple JSON: http://localhost:3000/api/simple
- Nested JSON: http://localhost:3000/api/nested
- Course Fees: http://localhost:3000/api/courses/fees?university=university1
- Health Check: http://localhost:3000/api/health

## 🔗 Pipedream Integration Setup

### Step 1: Create a Pipedream Workflow

1. Go to [Pipedream](https://pipedream.com) and sign up/login
2. Click "New Workflow"
3. Choose "HTTP API" as the trigger
4. Select "POST" method
5. Copy the webhook URL provided

### Step 2: Add Steps to Your Workflow

You can add steps like:
- **Send Email** - Send notification email when form is submitted
- **Save to Google Sheets** - Store leads in a spreadsheet
- **Send to Slack** - Get notifications in Slack
- **Save to Database** - Store in your preferred database

### Step 3: Update the Frontend

1. Open `frontend/script.js`
2. Find the line: `const PIPEDREAM_ENDPOINT = 'YOUR_PIPEDREAM_WEBHOOK_URL_HERE';`
3. Replace with your actual Pipedream webhook URL:
   ```javascript
   const PIPEDREAM_ENDPOINT = 'https://your-workflow-id.m.pipedream.net';
   ```

### Step 4: Test the Integration

1. Fill out the lead form on any landing page
2. Submit the form
3. Check your Pipedream workflow execution logs to verify data is received

## 📱 Responsive Design

The landing pages are fully responsive and optimized for:
- **Mobile devices** (320px and above)
- **Tablets** (768px and above)
- **Desktop** (1024px and above)

Features:
- Mobile-friendly navigation with hamburger menu
- Responsive grid layouts
- Touch-friendly buttons and form inputs
- Optimized typography for all screen sizes

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Free SSL)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd university-landing-assignment
   vercel
   ```

3. **Configure**
   - Set root directory to `university-landing-assignment`
   - Build command: `cd backend && npm install`
   - Output directory: `frontend`

### Option 2: Netlify (Free SSL)

1. **Create `netlify.toml`** in project root:
   ```toml
   [build]
     command = "cd backend && npm install"
     publish = "frontend"
   
   [[redirects]]
     from = "/api/*"
     to = "/.netlify/functions/api/:splat"
     status = 200
   ```

2. **Deploy via Netlify Dashboard**
   - Connect your Git repository
   - Set build settings as above
   - Deploy

### Option 3: Render (Free SSL)

1. Create a new Web Service
2. Connect your repository
3. Build command: `cd backend && npm install`
4. Start command: `cd backend && npm start`
5. Set environment variables if needed

### Option 4: Railway (Free SSL)

1. Create a new project
2. Connect your repository
3. Set root directory to `backend`
4. Railway will auto-detect Node.js and deploy

### Option 5: Heroku (Free SSL with Credit Card)

1. **Create `Procfile`** in backend directory:
   ```
   web: node index.js
   ```

2. **Deploy via Heroku CLI**
   ```bash
   cd backend
   heroku create your-app-name
   git push heroku main
   ```

## 🔒 SSL Certificate

All recommended hosting platforms (Vercel, Netlify, Render, Railway) provide free SSL certificates automatically. Your site will be accessible via `https://` once deployed.

## 📝 API Documentation

### GET /api/simple
Returns a simple JSON response.

**Response:**
```json
{
  "status": "success",
  "message": "This is a simple JSON response",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "data": {
    "version": "1.0.0",
    "environment": "development"
  }
}
```

### GET /api/nested
Returns a nested JSON response with university data.

**Response:**
```json
{
  "status": "success",
  "university": {
    "name": "Tech University",
    "location": {
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "coordinates": {
        "latitude": 19.0760,
        "longitude": 72.8777
      }
    },
    "departments": [...],
    "facilities": {...}
  }
}
```

### GET /api/courses/fees
Returns course fees data for a specific university.

**Query Parameters:**
- `university` (optional): `university1` or `university2` (default: `university1`)

**Response:**
```json
{
  "name": "Premier Tech University",
  "courses": [
    {
      "name": "B.Tech Computer Science",
      "fees": {
        "min": 120000,
        "max": 180000,
        "average": 150000
      },
      "duration": "4 years"
    }
  ]
}
```

## 🧪 Testing

### Test Form Submission
1. Navigate to any landing page
2. Fill out the lead form
3. Submit and verify success message appears
4. Check Pipedream workflow for received data

### Test API Endpoints
```bash
# Simple JSON
curl http://localhost:3000/api/simple

# Nested JSON
curl http://localhost:3000/api/nested

# Course Fees
curl http://localhost:3000/api/courses/fees?university=university1
```

## 📦 Production Checklist

- [ ] Update Pipedream webhook URL in `script.js`
- [ ] Test form submission end-to-end
- [ ] Verify all API endpoints work correctly
- [ ] Test responsive design on multiple devices
- [ ] Verify SSL certificate is active
- [ ] Test modal functionality
- [ ] Verify all CTAs work correctly
- [ ] Check browser console for errors

## 🐛 Troubleshooting

### Form not submitting
- Check browser console for errors
- Verify Pipedream webhook URL is correct
- Ensure CORS is enabled (already configured)

### Modal not opening
- Check browser console for JavaScript errors
- Verify API endpoint is accessible
- Check network tab for failed requests

### API endpoints not working
- Ensure backend server is running
- Check port number (default: 3000)
- Verify CORS configuration

## 📄 License

This project is created for assignment purposes.

## 👤 Author

University Landing Pages Assignment

---

## 📞 Support

For issues or questions, please check:
1. Browser console for errors
2. Network tab for failed requests
3. Pipedream workflow execution logs
4. Server logs for backend errors

---

**Note:** Remember to replace `YOUR_PIPEDREAM_WEBHOOK_URL_HERE` in `script.js` with your actual Pipedream webhook URL before deploying to production.


