import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:pulse/core/constants/api_constants.dart';
import 'package:pulse/data/services/storage_service.dart';

class IncidentService {
  final StorageService _storage = StorageService();

  Future<Map<String, dynamic>> getIncidents({
    int page = 1,
    int limit = 10,
    String? status,
    String? category,
    String? town,
  }) async {
    try {
      final token = await _storage.getToken();
      if (token == null) {
        return {'success': false, 'message': 'Not authenticated'};
      }

      final queryParams = {
        'page': page.toString(),
        'limit': limit.toString(),
        if (status != null) 'status': status,
        if (category != null) 'category': category,
        if (town != null) 'town': town,
      };

      final uri = Uri.parse(
        '${ApiConstants.baseUrl}/incidents',
      ).replace(queryParameters: queryParams);

      final response = await http.get(
        uri,
        headers: {
          'Authorization': 'Bearer $token',
          'Content-Type': 'application/json',
        },
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {
          'success': true,
          'incidents': data['incidents'],
          'totalPages': data['totalPages'],
          'currentPage': data['currentPage'],
          'total': data['total'],
        };
      } else {
        return {
          'success': false,
          'message': data['message'] ?? 'Failed to fetch incidents',
        };
      }
    } catch (e) {
      return {'success': false, 'message': 'Network error: ${e.toString()}'};
    }
  }

  Future<Map<String, dynamic>> getUserIncidents() async {
    try {
      final token = await _storage.getToken();
      if (token == null) {
        return {'success': false, 'message': 'Not authenticated'};
      }

      final response = await http.get(
        Uri.parse('${ApiConstants.baseUrl}/incidents?reportedBy=me'),
        headers: {
          'Authorization': 'Bearer $token',
          'Content-Type': 'application/json',
        },
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {'success': true, 'incidents': data['incidents']};
      } else {
        return {
          'success': false,
          'message': data['message'] ?? 'Failed to fetch user incidents',
        };
      }
    } catch (e) {
      return {'success': false, 'message': 'Network error: ${e.toString()}'};
    }
  }

  Future<Map<String, dynamic>> createIncident({
    required String title,
    required String description,
    required String category,
    required String location,
    required String address,
    required String town,
    String? severity,
    List<String>? images,
    List<String>? videos,
  }) async {
    try {
      final token = await _storage.getToken();
      if (token == null) {
        return {'success': false, 'message': 'Not authenticated'};
      }

      final requestBody = {
        'title': title,
        'description': description,
        'category': category,
        'location': location,
        'address': address,
        'town': town,
        if (severity != null) 'severity': severity,
        if (images != null && images.isNotEmpty) 'images': images,
        if (videos != null && videos.isNotEmpty) 'videos': videos,
      };

      final response = await http.post(
        Uri.parse('${ApiConstants.baseUrl}/incidents'),
        headers: {
          'Authorization': 'Bearer $token',
          'Content-Type': 'application/json',
        },
        body: jsonEncode(requestBody),
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        return {'success': true, 'incident': data};
      } else {
        return {
          'success': false,
          'message': data['message'] ?? 'Failed to create incident',
        };
      }
    } catch (e) {
      return {'success': false, 'message': 'Network error: ${e.toString()}'};
    }
  }

  Future<Map<String, dynamic>> getIncident(String id) async {
    try {
      final token = await _storage.getToken();
      if (token == null) {
        return {'success': false, 'message': 'Not authenticated'};
      }

      final response = await http.get(
        Uri.parse('${ApiConstants.baseUrl}/incidents/$id'),
        headers: {
          'Authorization': 'Bearer $token',
          'Content-Type': 'application/json',
        },
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {'success': true, 'incident': data};
      } else {
        return {
          'success': false,
          'message': data['message'] ?? 'Failed to fetch incident',
        };
      }
    } catch (e) {
      return {'success': false, 'message': 'Network error: ${e.toString()}'};
    }
  }
}
