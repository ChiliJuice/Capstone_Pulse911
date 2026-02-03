class Incident {
  final String id;
  final String title;
  final String description;
  final String category;
  final String severity;
  final String status; // Updated to use new enum values
  final String location;
  final List<String> images;
  final List<String> videos;
  final String reportedBy;
  final String? assignedTo;
  final String? resolution;
  final List<IncidentUpdate> updates;
  final DateTime createdAt;
  final DateTime updatedAt;

  // Status enum as per specification
  static const String STATUS_SUBMITTED = 'SUBMITTED';
  static const String STATUS_INVESTIGATING = 'INVESTIGATING';
  static const String STATUS_IN_PROGRESS = 'IN_PROGRESS';
  static const String STATUS_RESOLVED = 'RESOLVED';
  static const String STATUS_REJECTED = 'REJECTED';

  // Get all valid status values
  static List<String> get validStatuses => [
    STATUS_SUBMITTED,
    STATUS_INVESTIGATING,
    STATUS_IN_PROGRESS,
    STATUS_RESOLVED,
    STATUS_REJECTED,
  ];

  Incident({
    required this.id,
    required this.title,
    required this.description,
    required this.category,
    required this.severity,
    required this.status,
    required this.location,
    required this.images,
    required this.videos,
    required this.reportedBy,
    this.assignedTo,
    this.resolution,
    required this.updates,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Incident.fromJson(Map<String, dynamic> json) {
    return Incident(
      id: json['_id'] ?? json['id'],
      title: json['title'],
      description: json['description'],
      category: json['category'],
      severity: json['severity'] ?? 'medium',
      status: json['status'] ?? 'reported',
      location: json['location'] is String
          ? json['location']
          : json['location']['address'] ?? 'Unknown location',
      images: List<String>.from(json['images'] ?? []),
      videos: List<String>.from(json['videos'] ?? []),
      reportedBy: json['reportedBy'] is String
          ? json['reportedBy']
          : json['reportedBy']['_id'] ?? json['reportedBy']['id'],
      assignedTo: json['assignedTo'],
      resolution: json['resolution'],
      updates:
          (json['updates'] as List<dynamic>?)
              ?.map((update) => IncidentUpdate.fromJson(update))
              .toList() ??
          [],
      createdAt: DateTime.parse(json['createdAt']),
      updatedAt: DateTime.parse(json['updatedAt']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'category': category,
      'severity': severity,
      'status': status,
      'location': location,
      'images': images,
      'videos': videos,
      'reportedBy': reportedBy,
      'assignedTo': assignedTo,
      'resolution': resolution,
      'updates': updates.map((update) => update.toJson()).toList(),
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    };
  }
}

class IncidentUpdate {
  final String message;
  final String updatedBy;
  final DateTime timestamp;

  IncidentUpdate({
    required this.message,
    required this.updatedBy,
    required this.timestamp,
  });

  factory IncidentUpdate.fromJson(Map<String, dynamic> json) {
    return IncidentUpdate(
      message: json['message'],
      updatedBy: json['updatedBy'],
      timestamp: DateTime.parse(json['timestamp']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'message': message,
      'updatedBy': updatedBy,
      'timestamp': timestamp.toIso8601String(),
    };
  }
}
