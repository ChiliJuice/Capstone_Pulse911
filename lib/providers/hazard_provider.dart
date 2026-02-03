import 'package:flutter/material.dart';
import 'package:pulse/data/models/hazard.dart';
import 'package:pulse/data/services/hazard_service.dart';

// HazardProvider manages hazard-related data and operations
// Handles fetching hazards with location-based filtering for disaster monitoring
// Provides reactive state management for hazard data throughout the app
class HazardProvider with ChangeNotifier {
  // HazardService instance for API communication
  final HazardService _hazardService = HazardService();

  // Private state variables for hazard data and UI state
  List<Hazard> _hazards = []; // List of hazards in the area
  bool _isLoading = false; // Loading state for async operations
  String? _error; // Error message for failed operations

  // Public getters for accessing hazard data and state
  List<Hazard> get hazards => _hazards; // Available hazards
  bool get isLoading => _isLoading; // Loading indicator
  String? get error => _error; // Error message

  // Fetches hazards with location-based filtering
  // Supports filtering by town name or geographic coordinates with radius
  // Used for displaying hazards near user's location or selected town
  Future<void> fetchHazards({
    String? town, // Filter by town name
    double? latitude, // Geographic latitude for location-based filtering
    double? longitude, // Geographic longitude for location-based filtering
    double radius = 5000, // Search radius in meters (default 5km)
  }) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call hazard service to fetch hazards with location filters
      final result = await _hazardService.getHazards(
        town: town,
        latitude: latitude,
        longitude: longitude,
        radius: radius,
      );
      if (result['success']) {
        // Parse JSON response into Hazard objects
        _hazards = (result['hazards'] as List)
            .map((json) => Hazard.fromJson(json))
            .toList();
      } else {
        // Store error message if request failed
        _error = result['message'];
      }
    } catch (e) {
      // Handle exceptions during API call
      _error = e.toString();
    }

    // Update loading state and notify listeners
    _isLoading = false;
    notifyListeners();
  }

  // Clears any existing error messages
  // Useful for dismissing error states in UI
  void clearError() {
    _error = null;
    notifyListeners();
  }
}
