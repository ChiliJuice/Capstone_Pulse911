import 'package:socket_io_client/socket_io_client.dart' as io;
import 'package:flutter/material.dart';
import './storage_service.dart';

// SocketService manages real-time communication with the server
// Handles incident updates, user notifications, and connection management
class SocketService {
  static final SocketService _instance = SocketService._internal();
  factory SocketService() => _instance;

  SocketService._internal();

  io.Socket? _socket;
  final StorageService _storage = StorageService();

  // Connection status
  bool get isConnected => _socket?.connected ?? false;

  // Initialize socket connection
  Future<void> initSocket() async {
    try {
      final token = await _storage.getToken();
      if (token == null) return;

      // Create socket connection with authentication
      _socket = io.io('http://localhost:5000', <String, dynamic>{
        'transports': ['websocket'],
        'autoConnect': true,
        'auth': {'token': token},
      });

      // Set up event listeners
      _setupSocketListeners();

      // Connect to socket
      _socket?.connect();
    } catch (e) {
      debugPrint('Error initializing socket: $e');
    }
  }

  // Set up socket event listeners
  void _setupSocketListeners() {
    if (_socket == null) return;

    // Connection events
    _socket?.onConnect((_) {
      debugPrint('Socket connected');
    });

    _socket?.onDisconnect((_) {
      debugPrint('Socket disconnected');
    });

    _socket?.onConnectError((error) {
      debugPrint('Socket connection error: $error');
    });

    // Incident update events
    _socket?.on('incident:update', (data) {
      debugPrint('Incident update received: $data');
      // Notify listeners about incident updates
      _onIncidentUpdate?.call(data);
    });

    // New incident notification (for admins)
    _socket?.on('new-incident', (data) {
      debugPrint('New incident reported: $data');
      _onNewIncident?.call(data);
    });

    // Error handling
    _socket?.on('error', (error) {
      debugPrint('Socket error: $error');
    });
  }

  // Callback functions for incident updates
  Function(dynamic)? _onIncidentUpdate;
  Function(dynamic)? _onNewIncident;

  // Set callback for incident updates
  void setIncidentUpdateCallback(Function(dynamic) callback) {
    _onIncidentUpdate = callback;
  }

  // Set callback for new incidents
  void setNewIncidentCallback(Function(dynamic) callback) {
    _onNewIncident = callback;
  }

  // Join town-specific room for location-based updates
  void joinTownRoom(String townName) {
    _socket?.emit('join-town', townName);
  }

  // Update incident status (admin only)
  void updateIncidentStatus(
    String incidentId,
    String newStatus, {
    String? message,
  }) {
    _socket?.emit('update-incident-status', {
      'incidentId': incidentId,
      'newStatus': newStatus,
      'message': message ?? 'Status updated to $newStatus',
    });
  }

  // Disconnect socket
  void disconnect() {
    _socket?.disconnect();
    _socket = null;
  }

  // Reconnect socket (useful after token refresh)
  Future<void> reconnect() async {
    disconnect();
    await initSocket();
  }
}
