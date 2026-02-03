import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/core/utils/validators.dart';
import 'package:pulse/core/utils/helpers.dart';
import 'package:pulse/core/widgets/common_widgets.dart';
import 'package:pulse/providers/incident_provider.dart';

class ReportIncidentScreen extends StatefulWidget {
  const ReportIncidentScreen({super.key});

  @override
  State<ReportIncidentScreen> createState() => _ReportIncidentScreenState();
}

class _ReportIncidentScreenState extends State<ReportIncidentScreen> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _descriptionController = TextEditingController();
  final _locationController = TextEditingController();

  String _selectedCategory = 'Other';
  final List<String> _categories = [
    'Fire',
    'Flood',
    'Earthquake',
    'Accident',
    'Medical',
    'Crime',
    'Other',
  ];

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    _locationController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    final incidentProvider = Provider.of<IncidentProvider>(
      context,
      listen: false,
    );
    final success = await incidentProvider.createIncident(
      title: _titleController.text.trim(),
      description: _descriptionController.text.trim(),
      category: _selectedCategory,
      location: _locationController.text.trim(),
      address: _locationController.text.trim(), // Using same for now
      town: _locationController.text.trim().isNotEmpty
          ? _locationController.text
          : 'Unknown',
    );

    if (success && mounted) {
      Helpers.showSnackBar(context, AppStrings.reportSubmitted);
      Navigator.of(context).pop();
    } else if (mounted) {
      Helpers.showSnackBar(
        context,
        incidentProvider.error ?? AppStrings.somethingWentWrong,
        isError: true,
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final incidentProvider = Provider.of<IncidentProvider>(context);

    return Scaffold(
      appBar: AppBar(title: Text(AppStrings.reportIncident)),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const SizedBox(height: 24),
                const Icon(Icons.report, size: 64, color: Colors.red),
                const SizedBox(height: 24),
                Text(
                  'Report an Incident',
                  style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 8),
                Text(
                  'Help us keep your community safe by reporting incidents',
                  style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                    color: Theme.of(context).colorScheme.onSurfaceVariant,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 32),
                CustomTextField(
                  controller: _titleController,
                  label: AppStrings.incidentTitle,
                  validator: (value) =>
                      Validators.validateRequired(value, 'Title'),
                  prefixIcon: const Icon(Icons.title),
                ),
                const SizedBox(height: 16),
                DropdownButtonFormField<String>(
                  initialValue: _selectedCategory,
                  decoration: const InputDecoration(
                    labelText: AppStrings.incidentCategory,
                    prefixIcon: Icon(Icons.category),
                    border: OutlineInputBorder(),
                  ),
                  items: _categories.map((category) {
                    return DropdownMenuItem(
                      value: category,
                      child: Text(category),
                    );
                  }).toList(),
                  onChanged: (value) {
                    setState(() {
                      _selectedCategory = value!;
                    });
                  },
                  validator: (value) =>
                      Validators.validateRequired(value, 'Category'),
                ),
                const SizedBox(height: 16),
                CustomTextField(
                  controller: _locationController,
                  label: AppStrings.incidentLocation,
                  validator: (value) =>
                      Validators.validateRequired(value, 'Location'),
                  prefixIcon: const Icon(Icons.location_on),
                ),
                const SizedBox(height: 16),
                CustomTextField(
                  controller: _descriptionController,
                  label: AppStrings.incidentDescription,
                  maxLines: 4,
                  validator: (value) =>
                      Validators.validateRequired(value, 'Description'),
                  prefixIcon: const Icon(Icons.description),
                ),
                const SizedBox(height: 24),
                LoadingButton(
                  text: AppStrings.submitReport,
                  onPressed: _handleSubmit,
                  isLoading: incidentProvider.isLoading,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
