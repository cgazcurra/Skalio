import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/app.dart';

void main() {
  testWidgets(
    'SkalioApp renders without crashing',
    (tester) async {
      await tester.pumpWidget(
        const ProviderScope(child: SkalioApp()),
      );
      expect(find.byType(MaterialApp), findsOneWidget);
    },
  );
}
