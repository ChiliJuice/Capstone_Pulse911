import 'package:flutter/material.dart';
import 'package:pulse/core/widgets/common_widgets.dart';

class NotificationsScreen extends StatelessWidget {
  const NotificationsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Notifications')),
      body: const EmptyState(
        icon: Icons.notifications_none,
        message: 'No notifications yet',
        subMessage:
            'You\'ll receive notifications about incidents and hazards in your area',
      ),
    );
  }
}
