import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/core/utils/validators.dart';
import 'package:pulse/core/utils/helpers.dart';
import 'package:pulse/core/widgets/common_widgets.dart';
import 'package:pulse/providers/auth_provider.dart';
import 'package:pulse/routes/app_routes.dart';

// LoginScreen handles user authentication with email and password
// Provides form validation, error handling, and navigation to other auth screens
// Integrates with AuthProvider for state management and API calls
class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  // Form key for validation
  final _formKey = GlobalKey<FormState>();

  // Text controllers for form inputs
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  // Clean up controllers when widget is disposed
  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  // Handles the login process with validation and error handling
  Future<void> _handleLogin() async {
    // Validate form inputs before proceeding
    if (!_formKey.currentState!.validate()) return;

    // Access auth provider for login functionality
    final authProvider = Provider.of<AuthProvider>(context, listen: false);
    final success = await authProvider.login(
      _emailController.text.trim(), // Remove whitespace from email
      _passwordController.text,
    );

    // Handle successful login
    if (success && mounted) {
      // Show success message
      Helpers.showSnackBar(context, AppStrings.loginSuccess);
      // Navigate to main app screen and replace login screen
      Navigator.of(context).pushReplacementNamed(AppRoutes.main);
    } else if (mounted) {
      // Show error message on login failure
      Helpers.showSnackBar(
        context,
        authProvider.error ?? AppStrings.somethingWentWrong,
        isError: true,
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    // Access auth provider for loading state
    final authProvider = Provider.of<AuthProvider>(context);

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Form(
            key: _formKey, // Form key for validation
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const SizedBox(height: 48),

                // App branding section
                Text(
                  AppStrings.appName,
                  style: Theme.of(context).textTheme.headlineLarge?.copyWith(
                    color: Theme.of(context).colorScheme.primary,
                    fontWeight: FontWeight.bold,
                  ),
                  textAlign: TextAlign.center,
                ),
                Text(
                  AppStrings.tagline,
                  style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                    color: Theme.of(context).colorScheme.onSurfaceVariant,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 48),

                // Email input field
                CustomTextField(
                  controller: _emailController,
                  label: 'Email',
                  keyboardType: TextInputType.emailAddress,
                  validator: Validators.validateEmail, // Email validation
                  prefixIcon: const Icon(Icons.email),
                ),
                const SizedBox(height: 16),

                // Password input field
                CustomTextField(
                  controller: _passwordController,
                  label: 'Password',
                  obscureText: true, // Hide password text
                  validator: Validators.validatePassword, // Password validation
                  prefixIcon: const Icon(Icons.lock),
                ),
                const SizedBox(height: 8),

                // Forgot password link
                Align(
                  alignment: Alignment.centerRight,
                  child: TextButton(
                    onPressed: () {
                      // Navigate to forgot password screen
                      Navigator.of(context).pushNamed(AppRoutes.forgotPassword);
                    },
                    child: Text(AppStrings.forgotPassword),
                  ),
                ),
                const SizedBox(height: 24),

                // Login button with loading state
                LoadingButton(
                  text: AppStrings.login,
                  onPressed: _handleLogin,
                  isLoading: authProvider
                      .isLoading, // Show loading spinner during login
                ),
                const SizedBox(height: 24),

                // Sign up navigation
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      "Don't have an account?",
                      style: Theme.of(context).textTheme.bodyMedium,
                    ),
                    TextButton(
                      onPressed: () {
                        // Navigate to signup screen
                        Navigator.of(context).pushNamed(AppRoutes.signup);
                      },
                      child: Text(AppStrings.signup),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
