import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/providers/auth_provider.dart';
import 'package:pulse/routes/app_routes.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final authProvider = Provider.of<AuthProvider>(context);

    return Scaffold(
      appBar: AppBar(
        title: Text(AppStrings.profile),
        actions: [
          IconButton(
            icon: const Icon(Icons.edit),
            onPressed: () {
              Navigator.of(context).pushNamed(AppRoutes.editProfile);
            },
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            // Profile Header
            const CircleAvatar(
              radius: 50,
              child: Icon(Icons.person, size: 50, color: Colors.white),
            ),
            const SizedBox(height: 16),
            Text(
              authProvider.user?.name ?? 'User',
              style: Theme.of(
                context,
              ).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 4),
            Text(
              authProvider.user?.email ?? '',
              style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                color: Theme.of(context).colorScheme.onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 24),

            // Profile Options
            _buildProfileOption(
              context,
              icon: Icons.person,
              title: 'Edit Profile',
              onTap: () {
                Navigator.of(context).pushNamed(AppRoutes.editProfile);
              },
            ),
            _buildProfileOption(
              context,
              icon: Icons.notifications,
              title: 'Notifications',
              onTap: () {
                Navigator.of(
                  context,
                ).pushNamed(AppRoutes.notificationsSettings);
              },
            ),
            _buildProfileOption(
              context,
              icon: Icons.security,
              title: 'Privacy & Security',
              onTap: () {
                Navigator.of(context).pushNamed(AppRoutes.privacySettings);
              },
            ),
            _buildProfileOption(
              context,
              icon: Icons.help,
              title: 'Help & Support',
              onTap: () {
                Navigator.of(context).pushNamed(AppRoutes.help);
              },
            ),
            _buildProfileOption(
              context,
              icon: Icons.info,
              title: 'About',
              onTap: () {
                _showAboutDialog(context);
              },
            ),
            const Divider(),
            _buildProfileOption(
              context,
              icon: Icons.logout,
              title: 'Logout',
              onTap: () => _showLogoutDialog(context),
              color: Colors.red,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildProfileOption(
    BuildContext context, {
    required IconData icon,
    required String title,
    required VoidCallback onTap,
    Color? color,
  }) {
    return ListTile(
      leading: Icon(
        icon,
        color: color ?? Theme.of(context).colorScheme.primary,
      ),
      title: Text(title, style: TextStyle(color: color)),
      trailing: Icon(
        Icons.arrow_forward_ios,
        size: 16,
        color: Theme.of(context).colorScheme.onSurfaceVariant,
      ),
      onTap: onTap,
    );
  }

  void _showAboutDialog(BuildContext context) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(AppStrings.appName),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(AppStrings.tagline),
            const SizedBox(height: 16),
            const Text('Version: 1.0.0'),
            const Text('© 2024 PULSE 911 Team'),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: Text(AppStrings.ok),
          ),
        ],
      ),
    );
  }

  void _showLogoutDialog(BuildContext context) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Logout'),
        content: const Text('Are you sure you want to logout?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: Text(AppStrings.cancel),
          ),
          TextButton(
            onPressed: () {
              final authProvider = Provider.of<AuthProvider>(
                context,
                listen: false,
              );
              authProvider.logout();
              Navigator.of(
                context,
              ).pushNamedAndRemoveUntil(AppRoutes.login, (route) => false);
            },
            child: Text(
              AppStrings.logout,
              style: const TextStyle(color: Colors.red),
            ),
          ),
        ],
      ),
    );
  }
}
