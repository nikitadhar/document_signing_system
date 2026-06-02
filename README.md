Document Signing System

Project Overview : Document Signing System is a web-based application which is deveper to upload pdf and can sign on that electronically or digitally. Only authorized can able to upload any pdf and sign on that and download. This appication have user dashboard which is only visible when user loggedIn. user can see all document on there and can sign an un signed document and download from there.

Features Implemented: 
Authentication
User Registration
User Login
JWT-based Authentication
Secure Password Hashing using bcrypt
Logout Functionality
Document Management
Upload PDF Documents
Store Uploaded Documents
View Uploaded Documents
Download Documents
Manage Personal Document Library
Electronic Signatures
Add Signature to Documents
Save Signature Information
Generate Signed PDF Documents
Download Signed Documents
Dashboard
View All Documents
Track Document Status
Access Signed Documents
Continue Pending Signing Workflows
Security
Protected Routes
Authentication Middleware
Password Encryption
Cookie-Based Session Management

Technology Stack
Frontend
React.js
React Router
Axios
Material UI
Tailwind CSS
Backend
Node.js
Express.js
JWT Authentication
bcrypt
Multer
pdf-lib
Database
MongoDB
Mongoose
File Storage
Local File Storage (uploads directory)


Setup Instructions:
Prerequisites
Node.js (v18+ recommended)
MongoDB
Git
Clone Repository
git clone <repository-url>
cd document-signing-system
Backend Setup
cd backend

npm install

npm run dev
Frontend Setup
cd frontend

npm install

Environment Variables

Create a .env file in the backend directory.

PORT=5000

MONGODB_URL=mongodb://localhost:27017/document-signing

JWT_SECRET=your_jwt_secret

COOKIE_SECRET=your_cookie_secret


Architecture Overview
Frontend
Authentication Pages
Dashboard
Document Upload Module
Document Viewer
Signature Module
Backend
Authentication APIs
Document APIs
Signature APIs
File Upload Service
Database Layer
Database

MongoDB stores:

User Information
Document Metadata
Signature Information
Document Status

Database Design
Users Collection
{
  _id,
  name,
  email,
  password,
  createdAt
}
Documents Collection
{
  _id,
  title,
  fileUrl,
  uploadedBy
   signedPdf,
  signatureImage,
  status,
  createdAt
}
Relationships
One User → Many Documents
One Document → One Uploaded Owner
One Document → One Signature Record
PI Overview
Authentication
Method	Endpoint	Description
POST	/api/v1/user/signup	Register User
POST	/api/v1/user/login	Login User
GET	/api/v1/user/logout	Logout User

Deployment Information

frontend :Netlify
backend:vercel
database: mongoDb atlas
Future Improvements
Cloud Storage Integration (AWS S3)
Multi-Signer Support
Email Notifications
OTP Verification
QR Code Document Verification
Document Sharing
Signature Templates
Role-Based Access Control
Real Digital Signature Certificates
Mobile Application Support
Version Control for Documents