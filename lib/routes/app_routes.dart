// App Routes Configuration
// This file defines all named routes and their corresponding screen widgets
// Centralizes navigation configuration for the entire PULSE 911 application
// Used by MaterialApp for routing between different screens

import 'package:flutter/material.dart';
import 'package:pulse/features/auth/screens/login_screen.dart';
import 'package:pulse/features/auth/screens/signup_screen.dart';
import 'package:pulse/features/auth/screens/otp_verification_screen.dart';
import 'package:pulse/features/auth/screens/forgot_password_screen.dart';
import 'package:pulse/features/auth/screens/reset_password_screen.dart';
import 'package:pulse/features/home/screens/home_screen.dart';
import 'package:pulse/features/emergencies/screens/emergencies_screen.dart';
import 'package:pulse/features/hazards/screens/hazards_screen.dart';
import 'package:pulse/features/incidents/screens/reports_screen.dart';
import 'package:pulse/features/incidents/screens/report_incident_screen.dart';
import 'package:pulse/features/navigation/screens/main_navigation_screen.dart';
import 'package:pulse/features/notifications/screens/notifications_screen.dart';
import 'package:pulse/features/profile/screens/edit_profile_screen.dart';
import 'package:pulse/features/profile/screens/notifications_settings_screen.dart';
import 'package:pulse/features/profile/screens/privacy_settings_screen.dart';
import 'package:pulse/features/profile/screens/help_screen.dart';

// AppRoutes class contains string constants for all route names
// Using constants ensures type safety and prevents typos in route names
// These constants are used throughout the app for navigation
class AppRoutes {
  // Authentication routes
  static const String login = '/login'; // User login screen
  static const String signup = '/signup'; // User registration screen
  static const String otpVerification =
      '/otp-verification'; // OTP verification for email/phone
  static const String forgotPassword =
      '/forgot-password'; // Forgot password screen
  static const String resetPassword =
      '/reset-password'; // Password reset screen

  // Main application routes
  static const String home = '/home'; // Home dashboard screen
  static const String emergencies =
      '/emergencies'; // Emergency hotline directory
  static const String hazards = '/hazards'; // Hazard monitoring screen
  static const String reports = '/reports'; // User's incident reports history
  static const String reportIncident =
      '/report-incident'; // Incident reporting form
  static const String notifications = '/notifications'; // Notifications screen
  static const String editProfile = '/edit-profile'; // Edit profile screen
  static const String notificationsSettings =
      '/notifications-settings'; // Notifications settings
  static const String privacySettings = '/privacy-settings'; // Privacy settings
  static const String help = '/help'; // Help & support screen

  // Navigation route
  static const String main = '/main'; // Main navigation screen with bottom tabs
}

// appRoutes map defines the actual route-to-widget mapping
// Each route string maps to a WidgetBuilder function that creates the screen
// This map is passed to MaterialApp.routes for navigation handling
Map<String, WidgetBuilder> appRoutes = {
  // Authentication flow screens
  AppRoutes.login: (context) => const LoginScreen(), // Email/password login
  AppRoutes.signup: (context) => const SignupScreen(), // New user registration
  AppRoutes.otpVerification: (context) =>
      const OtpVerificationScreen(), // OTP input for verification
  AppRoutes.forgotPassword: (context) =>
      const ForgotPasswordScreen(), // Password recovery initiation
  AppRoutes.resetPassword: (context) =>
      const ResetPasswordScreen(), // New password setup
  // Main application screens
  AppRoutes.home: (context) =>
      const HomeScreen(), // Dashboard with recent incidents
  AppRoutes.emergencies: (context) =>
      const EmergenciesScreen(), // Emergency contact list
  AppRoutes.hazards: (context) =>
      const HazardsScreen(), // Hazard alerts and monitoring
  AppRoutes.reports: (context) =>
      const ReportsScreen(), // User's incident history
  AppRoutes.reportIncident: (context) =>
      const ReportIncidentScreen(), // New incident creation form
  AppRoutes.notifications: (context) =>
      const NotificationsScreen(), // Notifications screen
  AppRoutes.editProfile: (context) =>
      const EditProfileScreen(), // Edit profile screen
  AppRoutes.notificationsSettings: (context) =>
      const NotificationsSettingsScreen(), // Notifications settings
  AppRoutes.privacySettings: (context) =>
      const PrivacySettingsScreen(), // Privacy settings
  AppRoutes.help: (context) => const HelpScreen(), // Help & support screen
  // Main navigation container
  AppRoutes.main: (context) =>
      const MainNavigationScreen(), // Bottom tab navigation
};
