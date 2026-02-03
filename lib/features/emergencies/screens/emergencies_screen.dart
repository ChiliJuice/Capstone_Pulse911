import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:pulse/core/constants/strings.dart';

class EmergenciesScreen extends StatelessWidget {
  const EmergenciesScreen({super.key});

  final List<Map<String, dynamic>> _emergencyContacts = const [
    {
      'name': 'Police Emergency',
      'number': '911',
      'icon': Icons.local_police,
      'color': Colors.blue,
    },
    {
      'name': 'Fire Department',
      'number': '911',
      'icon': Icons.fire_truck,
      'color': Colors.red,
    },
    {
      'name': 'Medical Emergency',
      'number': '911',
      'icon': Icons.medical_services,
      'color': Colors.green,
    },
    {
      'name': 'Disaster Response',
      'number': '1-800-RED-CROSS',
      'icon': Icons.volunteer_activism,
      'color': Colors.red,
    },
    {
      'name': 'Coast Guard',
      'number': '911',
      'icon': Icons.sailing,
      'color': Colors.blue,
    },
    {
      'name': 'Poison Control',
      'number': '1-800-222-1222',
      'icon': Icons.science,
      'color': Colors.purple,
    },
  ];

  Future<void> _callEmergency(String number) async {
    final Uri url = Uri(scheme: 'tel', path: number);
    if (await canLaunchUrl(url)) {
      await launchUrl(url);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(AppStrings.emergencies)),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: _emergencyContacts.length,
        itemBuilder: (context, index) {
          final contact = _emergencyContacts[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: ListTile(
              leading: CircleAvatar(
                backgroundColor: contact['color'].withOpacity(0.1),
                child: Icon(contact['icon'], color: contact['color']),
              ),
              title: Text(contact['name']),
              subtitle: Text(contact['number']),
              trailing: IconButton(
                icon: const Icon(Icons.call),
                color: Colors.green,
                onPressed: () => _callEmergency(contact['number']),
              ),
              onTap: () => _callEmergency(contact['number']),
            ),
          );
        },
      ),
    );
  }
}
