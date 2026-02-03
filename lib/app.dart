import 'package:flutter/material.dart';
import 'package:pulse/routes/app_routes.dart';
import 'package:pulse/providers/auth_provider.dart';
import 'package:provider/provider.dart';

// PulseApp is the root widget of the application
// It configures the MaterialApp with Material 3 theme and routing
class PulseApp extends StatelessWidget {
  const PulseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      // App title displayed in the device task switcher
      title: 'PULSE 911',

      // Light theme configuration using Material 3 design system
      theme: ThemeData(
        // Enable Material 3 components and styling
        useMaterial3: true,

        // Color scheme based on green seed color for disaster management theme
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF4CAF50), // Green primary color
          brightness: Brightness.light,
        ),

        // App bar styling with centered title and no elevation
        appBarTheme: const AppBarTheme(centerTitle: true, elevation: 0),

        // Card styling with subtle elevation and rounded corners
        cardTheme: CardThemeData(
          elevation: 2,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
        ),

        // Elevated button styling with consistent padding and rounded corners
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(8),
            ),
          ),
        ),
      ),

      // Dark theme configuration matching the light theme
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF4CAF50),
          brightness: Brightness.dark,
        ),
      ),

      // Determine initial route based on authentication status
      // If user is authenticated, go to home screen, otherwise go to login
      initialRoute: _getInitialRoute(context),

      // Route definitions for navigation throughout the app
      routes: appRoutes,
    );
  }

  // Helper method to determine the initial route based on authentication state
  // This ensures users who are already logged in go directly to the home screen
  String _getInitialRoute(BuildContext context) {
    final authProvider = Provider.of<AuthProvider>(context, listen: false);
    return authProvider.isAuthenticated ? AppRoutes.home : AppRoutes.login;
  }
}
