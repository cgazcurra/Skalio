import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:skalio/app.dart';

// TODO(setup): import Firebase packages once FlutterFire CLI has been run:
// import 'package:firebase_app_check/firebase_app_check.dart';
// import 'package:firebase_core/firebase_core.dart';
// import 'package:skalio/firebase_options.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // TODO(setup): Uncomment after running `flutterfire configure`:
  // await Firebase.initializeApp(
  //   options: DefaultFirebaseOptions.currentPlatform,
  // );

  // App Check must be activated before any other Firebase service.
  // TODO(setup): Uncomment after Firebase is configured:
  // await FirebaseAppCheck.instance.activate(
  //   androidProvider: kDebugMode
  //       ? AndroidProvider.debug
  //       : AndroidProvider.playIntegrity,
  // );

  runApp(const ProviderScope(child: SkalioApp()));
}
