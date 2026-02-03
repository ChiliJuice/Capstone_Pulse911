import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/core/widgets/common_widgets.dart';
import 'package:pulse/providers/incident_provider.dart';

class ReportsScreen extends StatefulWidget {
  const ReportsScreen({super.key});

  @override
  State<ReportsScreen> createState() => _ReportsScreenState();
}

class _ReportsScreenState extends State<ReportsScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 4, vsync: this);
    _loadIncidents();
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  Future<void> _loadIncidents() async {
    final incidentProvider = Provider.of<IncidentProvider>(
      context,
      listen: false,
    );
    await incidentProvider.fetchUserIncidents();
  }

  @override
  Widget build(BuildContext context) {
    final incidentProvider = Provider.of<IncidentProvider>(context);

    return Scaffold(
      appBar: AppBar(
        title: Text(AppStrings.reports),
        bottom: TabBar(
          controller: _tabController,
          tabs: const [
            Tab(text: 'All'),
            Tab(text: 'Submitted'),
            Tab(text: 'In Progress'),
            Tab(text: 'Resolved'),
          ],
        ),
      ),
      body: TabBarView(
        controller: _tabController,
        children: [
          _buildIncidentList(incidentProvider.userIncidents, 'all'),
          _buildIncidentList(
            incidentProvider.userIncidents
                .where(
                  (incident) => incident.status.toLowerCase() == 'submitted',
                )
                .toList(),
            'submitted',
          ),
          _buildIncidentList(
            incidentProvider.userIncidents
                .where(
                  (incident) =>
                      incident.status.toLowerCase() == 'investigating',
                )
                .toList(),
            'investigating',
          ),
          _buildIncidentList(
            incidentProvider.userIncidents
                .where(
                  (incident) => incident.status.toLowerCase() == 'resolved',
                )
                .toList(),
            'resolved',
          ),
        ],
      ),
    );
  }

  Widget _buildIncidentList(List<dynamic> incidents, String filter) {
    if (incidents.isEmpty) {
      return EmptyState(
        icon: Icons.assignment,
        message: filter == 'all'
            ? 'No reports yet'
            : 'No ${filter.toLowerCase()} reports',
        subMessage: filter == 'all'
            ? 'Your submitted incident reports will appear here'
            : 'No reports with this status',
      );
    }

    return RefreshIndicator(
      onRefresh: _loadIncidents,
      child: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: incidents.length,
        itemBuilder: (context, index) {
          final incident = incidents[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          incident.title,
                          style: Theme.of(context).textTheme.titleMedium
                              ?.copyWith(fontWeight: FontWeight.bold),
                        ),
                      ),
                      StatusChip(status: incident.status),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(incident.description),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Icon(Icons.location_on, size: 16, color: Colors.grey),
                      const SizedBox(width: 4),
                      Text(
                        incident.location,
                        style: Theme.of(
                          context,
                        ).textTheme.bodySmall?.copyWith(color: Colors.grey),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'Reported: ${incident.createdAt.toString().split(' ')[0]}',
                    style: Theme.of(
                      context,
                    ).textTheme.bodySmall?.copyWith(color: Colors.grey),
                  ),
                  if (incident.status.toLowerCase() == 'resolved' &&
                      incident.resolution != null)
                    Padding(
                      padding: const EdgeInsets.only(top: 8),
                      child: Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: Colors.green.shade50,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: Colors.green.shade200),
                        ),
                        child: Row(
                          children: [
                            Icon(
                              Icons.check_circle,
                              size: 16,
                              color: Colors.green,
                            ),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                'Resolution: ${incident.resolution}',
                                style: Theme.of(context).textTheme.bodySmall
                                    ?.copyWith(color: Colors.green.shade800),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
