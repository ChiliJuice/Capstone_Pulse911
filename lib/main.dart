import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'app.dart';
import 'providers/auth_provider.dart';
import 'providers/incident_provider.dart';
import 'providers/hazard_provider.dart';

// Main entry point of the Flutter application
// This function initializes the app with state management providers
// and starts the PulseApp widget
void main() {
  runApp(
    // MultiProvider wraps the entire app to provide state management
    // This allows any widget in the app to access these providers
    MultiProvider(
      providers: [
        // AuthProvider manages user authentication state
        // Handles login, signup, OTP verification, and logout
        ChangeNotifierProvider(create: (_) => AuthProvider()),

        // IncidentProvider manages incident-related data and operations
        // Handles fetching, creating, and updating incidents
        ChangeNotifierProvider(create: (_) => IncidentProvider()),

        // HazardProvider manages hazard-related data
        // Handles fetching hazards by location and other hazard operations
        ChangeNotifierProvider(create: (_) => HazardProvider()),
      ],
      // PulseApp is the root widget that contains the MaterialApp
      // and handles routing based on authentication state
      child: const PulseApp(),
    ),
  );
}
