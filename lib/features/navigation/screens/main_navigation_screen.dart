import 'package:flutter/material.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/features/home/screens/home_screen.dart';
import 'package:pulse/features/emergencies/screens/emergencies_screen.dart';
import 'package:pulse/features/hazards/screens/hazards_screen.dart';
import 'package:pulse/features/incidents/screens/reports_screen.dart';
import 'package:pulse/features/profile/screens/profile_screen.dart';

// MainNavigationScreen provides the bottom navigation interface for the app
// Manages navigation between the five main sections: Home, Emergencies, Hazards, Reports, and Profile
// Uses a stateful widget to maintain the selected tab index across rebuilds
class MainNavigationScreen extends StatefulWidget {
  const MainNavigationScreen({super.key});

  @override
  State<MainNavigationScreen> createState() => _MainNavigationScreenState();
}

class _MainNavigationScreenState extends State<MainNavigationScreen> {
  // Current selected tab index (0-4 corresponding to the five main screens)
  int _selectedIndex = 0;

  // List of main screens/widgets for each tab
  // Order corresponds to the bottom navigation items
  static const List<Widget> _screens = [
    HomeScreen(), // Dashboard with incident feed and weather
    EmergenciesScreen(), // Emergency hotline directory
    HazardsScreen(), // Hazard monitoring and alerts
    ReportsScreen(), // User's incident history
    ProfileScreen(), // User profile and settings
  ];

  // Titles for each navigation tab (used for accessibility and labels)
  static const List<String> _titles = [
    AppStrings.home,
    AppStrings.emergencies,
    AppStrings.hazards,
    AppStrings.reports,
    AppStrings.profile,
  ];

  // Icons for each navigation tab
  static const List<IconData> _icons = [
    Icons.home, // Home/dashboard icon
    Icons.emergency, // Emergency services icon
    Icons.warning, // Hazard/warning icon
    Icons.assignment, // Reports/incidents icon
    Icons.person, // Profile/user icon
  ];

  // Handles tab selection changes
  // Updates the selected index and triggers a rebuild to show the new screen
  void _onItemTapped(int index) {
    setState(() {
      _selectedIndex = index;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      // Display the currently selected screen as the main body content
      body: _screens[_selectedIndex],

      // Bottom navigation bar with five tabs
      bottomNavigationBar: BottomNavigationBar(
        // Generate navigation items dynamically from the icons and titles lists
        items: List.generate(
          _screens.length,
          (index) => BottomNavigationBarItem(
            icon: Icon(_icons[index]), // Icon for the tab
            label: _titles[index], // Label text for the tab
          ),
        ),

        // Current selected tab index
        currentIndex: _selectedIndex,

        // Color theming for selected and unselected items
        selectedItemColor: Theme.of(
          context,
        ).colorScheme.primary, // Primary color for selected tab
        unselectedItemColor: Theme.of(
          context,
        ).colorScheme.onSurfaceVariant, // Muted color for unselected tabs
        backgroundColor: Theme.of(
          context,
        ).colorScheme.surface, // Background color matching theme
        // Fixed type ensures all tabs are always visible (no shifting animation)
        type: BottomNavigationBarType.fixed,

        // Callback when a tab is tapped
        onTap: _onItemTapped,
      ),
    );
  }
}
