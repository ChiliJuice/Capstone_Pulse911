import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:pulse/core/constants/api_constants.dart';

class HazardService {
  Future<Map<String, dynamic>> getHazards({
    String? town,
    double? latitude,
    double? longitude,
    double radius = 5000,
  }) async {
    try {
      final queryParams = <String, String>{};
      if (town != null) queryParams['town'] = town;
      if (latitude != null) queryParams['latitude'] = latitude.toString();
      if (longitude != null) queryParams['longitude'] = longitude.toString();
      queryParams['radius'] = radius.toString();

      final uri = Uri.parse(
        '${ApiConstants.baseUrl}/hazards',
      ).replace(queryParameters: queryParams);

      final response = await http.get(
        uri,
        headers: {'Content-Type': 'application/json'},
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {'success': true, 'hazards': data};
      } else {
        return {
          'success': false,
          'message': data['message'] ?? 'Failed to fetch hazards',
        };
      }
    } catch (e) {
      return {'success': false, 'message': 'Network error: ${e.toString()}'};
    }
  }

  Future<Map<String, dynamic>> getHazard(String id) async {
    try {
      final response = await http.get(
        Uri.parse('${ApiConstants.baseUrl}/hazards/$id'),
        headers: {'Content-Type': 'application/json'},
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {'success': true, 'hazard': data};
      } else {
        return {
          'success': false,
          'message': data['message'] ?? 'Failed to fetch hazard',
        };
      }
    } catch (e) {
      return {'success': false, 'message': 'Network error: ${e.toString()}'};
    }
  }
}
