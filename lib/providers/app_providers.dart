// State management providers
import 'package:provider/provider.dart';
import 'package:provider/single_child_widget.dart';
import 'package:pulse/providers/location_provider.dart';

// Provider setup for the app
List<SingleChildWidget> appProviders = [
  ChangeNotifierProvider(create: (_) => LocationProvider()),
];
