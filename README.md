# pulse

A new Flutter project.

## Getting Started

This project is a starting point for a Flutter application.

A few resources to get you started if this is your first Flutter project:

- [Lab: Write your first Flutter app](https://docs.flutter.dev/get-started/codelab)
- [Cookbook: Useful Flutter samples](https://docs.flutter.dev/cookbook)

For help getting started with Flutter development, view the
[online documentation](https://docs.flutter.dev/), which offers tutorials,
samples, guidance on mobile development, and a full API reference.

System Implementation Complete
Backend (Node.js/Express)

Incident Model: Updated with proper status enum (SUBMITTED → INVESTIGATING → IN_PROGRESS → RESOLVED) and mandatory media validation

Socket.IO Integration: Real-time incident updates with JWT authentication and room-based messaging

API Endpoints: Complete REST API with media upload support via Cloudinary
Authentication: JWT-based auth with OTP verification and secure token management

Mobile App (Flutter)
Real-Time Communication: Socket.IO client with automatic incident status updates

State Management: Provider pattern with live incident tracking

Media Upload: Multipart file uploads with proper validation

Authentication: Secure JWT storage and automatic token refresh

UI: Material 3 design with comprehensive incident reporting flow

Admin Dashboard (Web)

Live Updates: Real-time incident notifications and status changes

Analytics: Chart.js integration for incident statistics

Management: Full CRUD operations for incidents and users

Responsive Design: Bootstrap 5 with mobile-friendly interface

🚀 Ready for Testing
The system now supports:

Real-time incident reporting with media uploads

Live status updates between mobile app and admin dashboard

Location-based notifications via Socket.IO rooms

Secure authentication with JWT tokens

Government-grade validation for disaster reporting

📋 Next Steps for Testing

Start Backend Server:
cd backend
npm start

Run Mobile App:

Open Admin Dashboard:

Open admin/index.html in browser
Login with admin credentials

Test Real-Time Features:
Report incident from mobile app
Watch live updates in admin dashboard
Change status from admin panel
Verify mobile app receives updates instantly