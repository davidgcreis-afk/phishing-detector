# Phishing Detector

A simple phishing URL detection API using heuristic analysis.

## Features
- HTTPS validation
- IP address detection
- Suspicious keyword detection
- Risk scoring (LOW / MEDIUM / HIGH)

## Tech Stack
- Node.js
- Express

## How it works
The API analyzes a given URL and assigns a risk score based on common phishing indicators such as lack of HTTPS, use of IP addresses instead of domains, long URLs, and suspicious keywords.

## Endpoints

### POST /analyze
Analyzes a URL and returns a risk assessment.

#### Request
```json
{
  "url": "http://example.com/login"
}
Response
{
  "risk": "HIGH",
  "score": 7,
  "reasons": [
    "No HTTPS",
    "Uses IP address instead of domain",
    "Suspicious keywords"
  ]
}

Running locally
npm install
node server.js

Disclaimer

This project is for educational purposes only and demonstrates basic phishing detection heuristics.


---