import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/core/widgets/common_widgets.dart';
import 'package:pulse/providers/hazard_provider.dart';

class HazardsScreen extends StatefulWidget {
  const HazardsScreen({super.key});

  @override
  State<HazardsScreen> createState() => _HazardsScreenState();
}

class _HazardsScreenState extends State<HazardsScreen> {
  @override
  void initState() {
    super.initState();
    _loadHazards();
  }

  Future<void> _loadHazards() async {
    final hazardProvider = Provider.of<HazardProvider>(context, listen: false);
    await hazardProvider.fetchHazards();
  }

  @override
  Widget build(BuildContext context) {
    final hazardProvider = Provider.of<HazardProvider>(context);

    return Scaffold(
      appBar: AppBar(title: Text(AppStrings.hazards)),
      body: RefreshIndicator(
        onRefresh: _loadHazards,
        child: hazardProvider.isLoading
            ? const Center(child: CircularProgressIndicator())
            : hazardProvider.hazards.isEmpty
            ? const EmptyState(
                icon: Icons.warning,
                message: 'No hazards reported',
                subMessage: 'Stay safe! No hazards in your area currently.',
              )
            : ListView.builder(
                padding: const EdgeInsets.all(16),
                itemCount: hazardProvider.hazards.length,
                itemBuilder: (context, index) {
                  final hazard = hazardProvider.hazards[index];
                  return Card(
                    margin: const EdgeInsets.only(bottom: 12),
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Icon(
                                Icons.warning,
                                color: _getSeverityColor(hazard.severity),
                              ),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Text(
                                  hazard.title,
                                  style: Theme.of(context).textTheme.titleMedium
                                      ?.copyWith(fontWeight: FontWeight.bold),
                                ),
                              ),
                              StatusChip(
                                status: hazard.severity,
                                backgroundColor: _getSeverityColor(
                                  hazard.severity,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 8),
                          Text(hazard.description),
                          const SizedBox(height: 8),
                          Row(
                            children: [
                              Icon(
                                Icons.location_on,
                                size: 16,
                                color: Colors.grey,
                              ),
                              const SizedBox(width: 4),
                              Text(
                                hazard.location['address'] ??
                                    'Unknown location',
                                style: Theme.of(context).textTheme.bodySmall
                                    ?.copyWith(color: Colors.grey),
                              ),
                            ],
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Reported: ${hazard.createdAt.toString().split(' ')[0]}',
                            style: Theme.of(
                              context,
                            ).textTheme.bodySmall?.copyWith(color: Colors.grey),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
      ),
    );
  }

  Color _getSeverityColor(String severity) {
    switch (severity.toLowerCase()) {
      case 'low':
        return Colors.green;
      case 'medium':
        return Colors.orange;
      case 'high':
        return Colors.red;
      case 'critical':
        return Colors.red.shade900;
      default:
        return Colors.grey;
    }
  }
}
