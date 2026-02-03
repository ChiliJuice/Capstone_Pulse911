class Hazard {
  final String id;
  final String title;
  final String description;
  final String type;
  final String severity;
  final String status;
  final Map<String, dynamic> location;
  final double radius;
  final DateTime? startDate;
  final DateTime? endDate;
  final List<HazardNews> news;
  final String createdBy;
  final DateTime createdAt;
  final DateTime updatedAt;

  Hazard({
    required this.id,
    required this.title,
    required this.description,
    required this.type,
    required this.severity,
    required this.status,
    required this.location,
    required this.radius,
    this.startDate,
    this.endDate,
    required this.news,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Hazard.fromJson(Map<String, dynamic> json) {
    return Hazard(
      id: json['_id'] ?? json['id'],
      title: json['title'],
      description: json['description'],
      type: json['type'],
      severity: json['severity'] ?? 'medium',
      status: json['status'] ?? 'active',
      location: json['location'] ?? {},
      radius: (json['radius'] ?? 1000).toDouble(),
      startDate: json['startDate'] != null
          ? DateTime.parse(json['startDate'])
          : null,
      endDate: json['endDate'] != null ? DateTime.parse(json['endDate']) : null,
      news:
          (json['news'] as List<dynamic>?)
              ?.map((newsItem) => HazardNews.fromJson(newsItem))
              .toList() ??
          [],
      createdBy: json['createdBy'] is String
          ? json['createdBy']
          : json['createdBy']['_id'] ?? json['createdBy']['id'],
      createdAt: DateTime.parse(json['createdAt']),
      updatedAt: DateTime.parse(json['updatedAt']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'type': type,
      'severity': severity,
      'status': status,
      'location': location,
      'radius': radius,
      'startDate': startDate?.toIso8601String(),
      'endDate': endDate?.toIso8601String(),
      'news': news.map((newsItem) => newsItem.toJson()).toList(),
      'createdBy': createdBy,
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    };
  }
}

class HazardNews {
  final String title;
  final String content;
  final String? source;
  final String? url;
  final DateTime publishedAt;

  HazardNews({
    required this.title,
    required this.content,
    this.source,
    this.url,
    required this.publishedAt,
  });

  factory HazardNews.fromJson(Map<String, dynamic> json) {
    return HazardNews(
      title: json['title'],
      content: json['content'],
      source: json['source'],
      url: json['url'],
      publishedAt: DateTime.parse(json['publishedAt']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'title': title,
      'content': content,
      'source': source,
      'url': url,
      'publishedAt': publishedAt.toIso8601String(),
    };
  }
}
