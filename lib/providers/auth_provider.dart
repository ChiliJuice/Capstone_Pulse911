import 'package:flutter/material.dart';
import 'package:pulse/data/models/user.dart';
import 'package:pulse/data/services/auth_service.dart';

// AuthProvider manages authentication state and operations throughout the app
// It handles user login, registration, OTP verification, password reset, and logout
// Uses ChangeNotifier to notify UI components when authentication state changes
class AuthProvider with ChangeNotifier {
  // AuthService instance for API communication
  final AuthService _authService = AuthService();

  // Private state variables for user data, loading state, and error messages
  User? _user; // Current authenticated user
  bool _isLoading = false; // Loading state for async operations
  String? _error; // Error message for failed operations

  // Public getters for accessing authentication state
  User? get user => _user; // Current user data
  bool get isLoading => _isLoading; // Loading indicator
  String? get error => _error; // Error message
  bool get isAuthenticated => _user != null; // Authentication status

  // Authenticates user with email and password
  // Updates loading state and notifies listeners during the process
  // Returns true if login successful, false otherwise
  Future<bool> login(String email, String password) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call auth service to perform login
      final result = await _authService.login(email, password);
      if (result['success']) {
        // Login successful - store user data and update state
        _user = User.fromJson(result['user']);
        _isLoading = false;
        notifyListeners();
        return true;
      } else {
        // Login failed - store error message
        _error = result['message'];
        _isLoading = false;
        notifyListeners();
        return false;
      }
    } catch (e) {
      // Handle exceptions during login process
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Registers a new user account with provided details
  // Handles the complete registration flow including API call and state updates
  Future<bool> register(
    String name,
    String email,
    String phone,
    String password,
  ) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call auth service to register new user
      final result = await _authService.register(name, email, phone, password);
      _isLoading = false;
      notifyListeners();
      return result['success'];
    } catch (e) {
      // Handle registration errors
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Verifies OTP code for email verification or password reset
  // Type parameter determines whether it's for registration or password reset
  Future<bool> verifyOtp(String email, String otp, String type) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call auth service to verify OTP
      final result = await _authService.verifyOtp(email, otp, type);
      _isLoading = false;
      notifyListeners();
      return result['success'];
    } catch (e) {
      // Handle OTP verification errors
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Initiates password reset process by sending OTP to user's email
  // Used when user forgets their password
  Future<bool> forgotPassword(String email) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call auth service to send password reset OTP
      final result = await _authService.forgotPassword(email);
      _isLoading = false;
      notifyListeners();
      return result['success'];
    } catch (e) {
      // Handle password reset initiation errors
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Completes password reset process with OTP verification and new password
  // Requires email, OTP code, and new password
  Future<bool> resetPassword(
    String email,
    String otp,
    String newPassword,
  ) async {
    // Set loading state and clear previous errors
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      // Call auth service to reset password
      final result = await _authService.resetPassword(email, otp, newPassword);
      _isLoading = false;
      notifyListeners();
      return result['success'];
    } catch (e) {
      // Handle password reset errors
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  // Logs out the current user by clearing user data and authentication state
  // Notifies listeners to update UI accordingly
  void logout() {
    _user = null;
    _error = null;
    notifyListeners();
  }

  // Clears any existing error messages
  // Useful for dismissing error states in UI
  void clearError() {
    _error = null;
    notifyListeners();
  }
}
