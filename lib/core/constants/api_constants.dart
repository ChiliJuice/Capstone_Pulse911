// API constants
class ApiConstants {
  static const String baseUrl = 'http://localhost:5000/api';

  // Auth endpoints
  static const String login = '/auth/login';
  static const String register = '/auth/register';
  static const String verifyOtp = '/auth/verify-otp';
  static const String forgotPassword = '/auth/forgot-password';
  static const String resetPassword = '/auth/reset-password';

  // Incident endpoints
  static const String incidents = '/incidents';

  // Hazard endpoints
  static const String hazards = '/hazards';

  // Admin endpoints
  static const String admin = '/admin';
}
