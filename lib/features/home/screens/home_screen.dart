import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/core/widgets/common_widgets.dart';
import 'package:pulse/providers/incident_provider.dart';
import 'package:pulse/providers/hazard_provider.dart';
import 'package:pulse/routes/app_routes.dart';

// HomeScreen serves as the main dashboard of the PULSE 911 app
// Displays weather information, quick actions, and recent incidents
// Acts as the primary entry point after user authentication
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  // Initialize the screen by loading incident and hazard data
  @override
  void initState() {
    super.initState();
    _loadData();
  }

  // Loads initial data for the dashboard
  // Fetches recent incidents and nearby hazards in parallel for better performance
  Future<void> _loadData() async {
    final incidentProvider = Provider.of<IncidentProvider>(
      context,
      listen: false,
    );
    final hazardProvider = Provider.of<HazardProvider>(context, listen: false);

    // Load incidents and hazards concurrently
    await Future.wait([
      incidentProvider.fetchIncidents(),
      hazardProvider.fetchHazards(),
    ]);
  }

  @override
  Widget build(BuildContext context) {
    // Access providers for reactive data updates
    final incidentProvider = Provider.of<IncidentProvider>(context);

    return Scaffold(
      // App bar with app title and notifications button
      appBar: AppBar(
        title: Text(AppStrings.appName),
        actions: [
          IconButton(
            icon: const Icon(Icons.notifications),
            onPressed: () {
              Navigator.of(context).pushNamed(AppRoutes.notifications);
            },
          ),
        ],
      ),

      // Main body with pull-to-refresh functionality
      body: RefreshIndicator(
        onRefresh: _loadData, // Refresh data when user pulls down
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Weather information card
              _buildWeatherCard(),
              const SizedBox(height: 24),

              // Quick action buttons section
              Text(
                'Quick Actions',
                style: Theme.of(
                  context,
                ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 16),

              // Row of quick action cards
              Row(
                children: [
                  // Report incident quick action
                  Expanded(
                    child: _buildQuickActionCard(
                      icon: Icons.report,
                      title: 'Report Incident',
                      onTap: () => Navigator.of(
                        context,
                      ).pushNamed(AppRoutes.reportIncident),
                    ),
                  ),
                  const SizedBox(width: 16),

                  // Emergency hotline quick action
                  Expanded(
                    child: _buildQuickActionCard(
                      icon: Icons.emergency,
                      title: 'Emergency',
                      onTap: () => Navigator.of(
                        context,
                      ).pushNamed(AppRoutes.emergencies),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),

              // Recent incidents section header with "View All" button
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Recent Incidents',
                    style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  TextButton(
                    onPressed: () =>
                        Navigator.of(context).pushNamed(AppRoutes.reports),
                    child: const Text('View All'),
                  ),
                ],
              ),
              const SizedBox(height: 16),

              // Conditional rendering based on data loading state
              if (incidentProvider.isLoading)
                // Show loading indicator while fetching data
                const Center(child: CircularProgressIndicator())
              else if (incidentProvider.incidents.isEmpty)
                // Show empty state when no incidents are available
                const EmptyState(
                  icon: Icons.assignment,
                  message: 'No incidents reported',
                  subMessage: 'Be the first to report an incident in your area',
                )
              else
                // Display list of recent incidents (limited to 3)
                ListView.builder(
                  shrinkWrap: true, // Allow list to take only needed space
                  physics:
                      const NeverScrollableScrollPhysics(), // Disable scrolling (handled by parent)
                  itemCount: incidentProvider.incidents
                      .take(3)
                      .length, // Show only first 3 incidents
                  itemBuilder: (context, index) {
                    final incident = incidentProvider.incidents[index];
                    return Card(
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        // Status icon with color coding
                        leading: Icon(
                          Icons.warning,
                          color: _getStatusColor(incident.status),
                        ),
                        // Incident title and description
                        title: Text(incident.title),
                        subtitle: Text(incident.description),
                        // Status chip for visual status indication
                        trailing: StatusChip(status: incident.status),
                      ),
                    );
                  },
                ),
            ],
          ),
        ),
      ),

      // Floating action button for quick incident reporting
      floatingActionButton: FloatingActionButton(
        onPressed: () =>
            Navigator.of(context).pushNamed(AppRoutes.reportIncident),
        child: const Icon(Icons.add),
      ),
    );
  }

  // Builds the weather information card
  // Currently shows static weather data (could be connected to weather API)
  Widget _buildWeatherCard() {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            // Weather icon (sunny)
            const Icon(Icons.wb_sunny, size: 48, color: Colors.orange),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Weather alert title
                  Text(
                    'Weather Alert',
                    style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 4),
                  // Weather description
                  const Text(
                    'Sunny, 28°C - No weather alerts in your area',
                    style: TextStyle(color: Colors.grey),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // Builds a quick action card with icon, title, and tap handler
  // Used for report incident and emergency actions
  Widget _buildQuickActionCard({
    required IconData icon,
    required String title,
    required VoidCallback onTap,
  }) {
    return Card(
      child: InkWell(
        onTap: onTap, // Handle tap to navigate to respective screen
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            children: [
              // Action icon with primary theme color
              Icon(
                icon,
                size: 32,
                color: Theme.of(context).colorScheme.primary,
              ),
              const SizedBox(height: 8),
              // Action title text
              Text(
                title,
                style: Theme.of(
                  context,
                ).textTheme.bodyMedium?.copyWith(fontWeight: FontWeight.w500),
                textAlign: TextAlign.center,
              ),
            ],
          ),
        ),
      ),
    );
  }

  // Returns appropriate color for incident status
  // Used for status icons and visual status indication
  Color _getStatusColor(String status) {
    switch (status.toLowerCase()) {
      case 'submitted':
        return Colors.blue; // Blue for newly submitted incidents
      case 'investigating':
        return Colors.orange; // Orange for incidents being investigated
      case 'resolved':
        return Colors.green; // Green for resolved incidents
      case 'closed':
        return Colors.grey; // Grey for closed incidents
      default:
        return Colors.grey; // Default grey for unknown status
    }
  }
}
