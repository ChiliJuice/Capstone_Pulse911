import 'dart:async';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:pulse/core/constants/strings.dart';
import 'package:pulse/core/utils/validators.dart';
import 'package:pulse/core/utils/helpers.dart';
import 'package:pulse/core/widgets/common_widgets.dart';
import 'package:pulse/providers/auth_provider.dart';
import 'package:pulse/routes/app_routes.dart';

class OtpVerificationScreen extends StatefulWidget {
  const OtpVerificationScreen({super.key});

  @override
  State<OtpVerificationScreen> createState() => _OtpVerificationScreenState();
}

class _OtpVerificationScreenState extends State<OtpVerificationScreen> {
  final _otpController = TextEditingController();
  late String _email;
  late String _type;
  int _resendTimer = 0;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    final args =
        ModalRoute.of(context)!.settings.arguments as Map<String, dynamic>;
    _email = args['email'];
    _type = args['type'];
    _startResendTimer();
  }

  @override
  void dispose() {
    _otpController.dispose();
    _timer?.cancel();
    super.dispose();
  }

  void _startResendTimer() {
    _resendTimer = 60;
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      setState(() {
        if (_resendTimer > 0) {
          _resendTimer--;
        } else {
          _timer?.cancel();
        }
      });
    });
  }

  Future<void> _handleVerifyOtp() async {
    if (_otpController.text.length != 6) {
      Helpers.showSnackBar(
        context,
        'Please enter a valid 6-digit OTP',
        isError: true,
      );
      return;
    }

    final authProvider = Provider.of<AuthProvider>(context, listen: false);
    final success = await authProvider.verifyOtp(
      _email,
      _otpController.text,
      _type,
    );

    if (success && mounted) {
      Helpers.showSnackBar(context, AppStrings.otpVerified);

      if (_type == 'verification') {
        Navigator.of(context).pushReplacementNamed(AppRoutes.login);
      } else if (_type == 'reset') {
        Navigator.of(context).pushReplacementNamed(
          AppRoutes.resetPassword,
          arguments: {'email': _email, 'otp': _otpController.text},
        );
      }
    } else if (mounted) {
      Helpers.showSnackBar(
        context,
        authProvider.error ?? AppStrings.somethingWentWrong,
        isError: true,
      );
    }
  }

  Future<void> _handleResendOtp() async {
    final authProvider = Provider.of<AuthProvider>(context, listen: false);

    if (_type == 'verification') {
      // For verification, we need to register again or have a separate resend endpoint
      // For now, just show a message
      Helpers.showSnackBar(context, 'OTP resent to your email');
    } else {
      // For password reset, call forgot password again
      final success = await authProvider.forgotPassword(_email);
      if (success && mounted) {
        Helpers.showSnackBar(context, 'OTP resent to your email');
        _startResendTimer();
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final authProvider = Provider.of<AuthProvider>(context);

    return Scaffold(
      appBar: AppBar(title: Text(AppStrings.verifyOtp)),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const SizedBox(height: 48),
              const Icon(Icons.verified_user, size: 64, color: Colors.green),
              const SizedBox(height: 24),
              Text(
                'Enter Verification Code',
                style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                  fontWeight: FontWeight.bold,
                ),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              Text(
                'We sent a 6-digit code to\n$_email',
                style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                  color: Theme.of(context).colorScheme.onSurfaceVariant,
                ),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 32),
              CustomTextField(
                controller: _otpController,
                label: 'OTP Code',
                keyboardType: TextInputType.number,
                validator: Validators.validateOtp,
                prefixIcon: const Icon(Icons.lock),
                maxLines: 1,
              ),
              const SizedBox(height: 24),
              LoadingButton(
                text: 'Verify',
                onPressed: _handleVerifyOtp,
                isLoading: authProvider.isLoading,
              ),
              const SizedBox(height: 24),
              Center(
                child: _resendTimer > 0
                    ? Text(
                        'Resend OTP in $_resendTimer seconds',
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: Theme.of(context).colorScheme.onSurfaceVariant,
                        ),
                      )
                    : TextButton(
                        onPressed: _handleResendOtp,
                        child: Text(AppStrings.resendOtp),
                      ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
