import 'package:flutter/material.dart';
import 'package:pulse/data/models/incident.dart';
import 'package:pulse/data/services/incident_service.dart';
import 'package:pulse/data/services/socket_service.dart';

// IncidentProvider manages incident-related data and operations
// Handles fetching public incidents, user-specific incidents, and creating new incidents
// Provides reactive state management for incident data throughout the app
class IncidentProvider with ChangeNotifier {
  // IncidentService instance for API communication
  final IncidentService _incidentService = IncidentService();

  // SocketService for real-time updates
  final SocketService _socketService = SocketService();

  // Private state variables for incident data and UI state
  List<Incident> _incidents = []; // Public incidents feed
  List<Incident> _userIncidents = []; // Current user's reported incidents
  bool _isLoading = false; // Loading state for async operations
  String? _error; // Error message for failed operations

  // Public getters for accessing incident data and state
  List<Incident> get incidents => _incidents; // Public incidents
  List<Incident> get userIncidents => _userIncidents; // User's incidents
  bool get isLoading => _isLoading; // Loading indicator
  String? get error => _error; // Error message

  // Initialize socket listeners for real-time updates
  void initSocketListeners() {
    _socketService.setIncidentUpdateCallback(_handleIncidentUpdate);
  }

  // Handle real-time incident updates from socket
  void _handleIncidentUpdate(dynamic data) {
    try {
      final incidentId = data['incidentId'];
      final updatedIncident = data['incident'];

      // Update incident in public incidents list
      final publicIndex = _incidents.indexWhere(
        (incident) => incident.id == incidentId,
      );
      if (publicIndex != -1) {
        _incidents[publicIndex] = Incident.fromJson({
          ..._incidents[publicIndex].toJson(),
          'status': updatedIncident['status'],
          'updatedAt': updatedIncident['updatedAt'],
          'updates': [
            ..._incidents[publicIndex].updates.map((u) => u.toJson()),
            updatedIncident['updates'][0], // Add the latest update
          ],
        });
      }

      // Update incident in user incidents list
      final userIndex = _userIncidents.indexWhere(
        (incident) => incident.id == incidentId,
      );
      if (userIndex != -1) {
        _userIncidents[userIndex] = Incident.fromJson({
          ..._userIncidents[userIndex].toJson(),
          'status': updatedIncident['status'],
          'updatedAt': updatedIncident['updatedAt'],
          'updates': [
            ..._userIncidents[userIndex].updates.map((u) => u.toJson()),
            updatedIncident['updates'][0], // Add the latest update
          ],
        });
      }

      // Notify listeners to update UI
      notifyListeners();
    } catch (e) {
      debugPrint('Error handling incident update: $e');
    }
  }

  // Fetches public incidents with optional filtering by status and category
  // Supports pagination for loading more incidents
  // Updates loading state and notifies listeners during the process
  Future<void> fetchIncidents({
    int page = 1,
    String? status,
    String? category,
  }) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call incident service to fetch incidents with filters
      final result = await _incidentService.getIncidents(
        page: page,
        status: status,
        category: category,
      );
      if (result['success']) {
        // Parse JSON response into Incident objects
        _incidents = (result['incidents'] as List)
            .map((json) => Incident.fromJson(json))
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

  // Fetches incidents reported by the current authenticated user
  // Used in the reports screen to show user's incident history
  Future<void> fetchUserIncidents() async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call incident service to get user's incidents
      final result = await _incidentService.getUserIncidents();
      if (result['success']) {
        // Parse JSON response into Incident objects
        _userIncidents = (result['incidents'] as List)
            .map((json) => Incident.fromJson(json))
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

  // Creates a new incident report with all required details
  // Supports media uploads (images and videos) as part of the incident
  // Automatically refreshes user's incidents after successful creation
  Future<bool> createIncident({
    required String title,
    required String description,
    required String category,
    required String location,
    required String address,
    required String town,
    List<String>? images,
    List<String>? videos,
  }) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call incident service to create new incident
      final result = await _incidentService.createIncident(
        title: title,
        description: description,
        category: category,
        location: location,
        address: address,
        town: town,
        images: images,
        videos: videos,
      );

      if (result['success']) {
        // Refresh user's incidents to include the new one
        await fetchUserIncidents();
        _isLoading = false;
        notifyListeners();
        return true;
      } else {
        // Store error message if creation failed
        _error = result['message'];
        _isLoading = false;
        notifyListeners();
        return false;
      }
    } catch (e) {
      // Handle exceptions during incident creation
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Clears any existing error messages
  // Useful for dismissing error states in UI
  void clearError() {
    _error = null;
    notifyListeners();
  }
}
