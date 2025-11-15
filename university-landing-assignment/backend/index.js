const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Simple JSON API endpoint
app.get('/api/simple', (req, res) => {
  res.json({
    status: 'success',
    message: 'This is a simple JSON response',
    timestamp: new Date().toISOString(),
    data: {
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    }
  });
});

// Nested JSON API endpoint
app.get('/api/nested', (req, res) => {
  res.json({
    status: 'success',
    university: {
      name: 'Tech University',
      location: {
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        coordinates: {
          latitude: 19.0760,
          longitude: 72.8777
        }
      },
      departments: [
        {
          name: 'Computer Science',
          courses: [
            {
              name: 'B.Tech Computer Science',
              duration: '4 years',
              fees: {
                annual: 150000,
                total: 600000,
                currency: 'INR'
              }
            },
            {
              name: 'M.Tech Computer Science',
              duration: '2 years',
              fees: {
                annual: 200000,
                total: 400000,
                currency: 'INR'
              }
            }
          ],
          faculty: {
            total: 25,
            professors: 10,
            associateProfessors: 15
          }
        },
        {
          name: 'Business Administration',
          courses: [
            {
              name: 'MBA',
              duration: '2 years',
              fees: {
                annual: 300000,
                total: 600000,
                currency: 'INR'
              }
            }
          ],
          faculty: {
            total: 15,
            professors: 5,
            associateProfessors: 10
          }
        }
      ],
      facilities: {
        library: {
          books: 50000,
          digitalResources: true,
          studySpaces: 200
        },
        laboratories: 15,
        hostels: {
          capacity: 2000,
          available: true
        }
      }
    }
  });
});

// Course fees API endpoint
app.get('/api/courses/fees', (req, res) => {
  const university = req.query.university || 'university1';
  
  const feesData = {
    university1: {
      name: 'Premier Tech University',
      courses: [
        {
          name: 'B.Tech Computer Science',
          fees: {
            min: 120000,
            max: 180000,
            average: 150000
          },
          duration: '4 years'
        },
        {
          name: 'B.Tech Electronics',
          fees: {
            min: 100000,
            max: 160000,
            average: 130000
          },
          duration: '4 years'
        },
        {
          name: 'MBA',
          fees: {
            min: 250000,
            max: 350000,
            average: 300000
          },
          duration: '2 years'
        },
        {
          name: 'BBA',
          fees: {
            min: 80000,
            max: 120000,
            average: 100000
          },
          duration: '3 years'
        },
        {
          name: 'M.Tech Computer Science',
          fees: {
            min: 180000,
            max: 220000,
            average: 200000
          },
          duration: '2 years'
        }
      ]
    },
    university2: {
      name: 'Global Business University',
      courses: [
        {
          name: 'MBA',
          fees: {
            min: 300000,
            max: 400000,
            average: 350000
          },
          duration: '2 years'
        },
        {
          name: 'BBA',
          fees: {
            min: 100000,
            max: 150000,
            average: 125000
          },
          duration: '3 years'
        },
        {
          name: 'B.Com',
          fees: {
            min: 60000,
            max: 90000,
            average: 75000
          },
          duration: '3 years'
        },
        {
          name: 'M.Com',
          fees: {
            min: 80000,
            max: 120000,
            average: 100000
          },
          duration: '2 years'
        },
        {
          name: 'B.Tech Computer Science',
          fees: {
            min: 140000,
            max: 200000,
            average: 170000
          },
          duration: '4 years'
        }
      ]
    }
  };

  res.json(feesData[university] || feesData.university1);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve landing pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/university1', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/university1.html'));
});

app.get('/university2', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/university2.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});


