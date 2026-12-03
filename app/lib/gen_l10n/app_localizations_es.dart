// ignore: unused_import
import 'package:intl/intl.dart' as intl;
import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Spanish Castilian (`es`).
class AppLocalizationsEs extends AppLocalizations {
  AppLocalizationsEs([String locale = 'es']) : super(locale);

  @override
  String get appName => 'Skalio';

  @override
  String get errorGeneric => 'Algo salió mal. Por favor, inténtalo de nuevo.';

  @override
  String get errorNetwork => 'Sin conexión a internet. Revisa tu red.';

  @override
  String get errorAuth =>
      'Error al iniciar sesión. Por favor, inténtalo de nuevo.';

  @override
  String get errorStorage =>
      'No se pudieron guardar tus datos. Por favor, inténtalo de nuevo.';

  @override
  String get errorOffline => 'Estás sin conexión. Tus datos están seguros.';

  @override
  String get errorWriteFailed =>
      'No se pudo guardar tu registro. Por favor, inténtalo de nuevo.';

  @override
  String get errorReadFailed =>
      'No se pudieron cargar tus datos. Desliza hacia abajo para actualizar.';

  @override
  String get errorHealthConnectUnavailable =>
      'Health Connect no está disponible en este dispositivo.';

  @override
  String get errorIapFailed =>
      'No se pudo completar la compra. Por favor, inténtalo de nuevo.';

  @override
  String get errorCsvImportFailed =>
      'No pudimos leer este archivo. Asegúrate de que sea un CSV con columnas de fecha y peso.';

  @override
  String get actionContinue => 'Continuar';

  @override
  String get actionSave => 'Guardar';

  @override
  String get actionCancel => 'Cancelar';

  @override
  String get actionSkip => 'Omitir por ahora';

  @override
  String get actionRetry => 'Intentar de nuevo';

  @override
  String get scaleWeightLabel => 'Peso en báscula';

  @override
  String get goalWeightLabel => 'Peso objetivo';

  @override
  String get thisWeekLabel => 'Esta semana';

  @override
  String get deltaVsLastWeek => 'vs la semana pasada';

  @override
  String deltaVsWeeksAgo(int count) {
    return 'vs hace $count semanas';
  }

  @override
  String get deltaNoHistory => 'Aún no hay suficiente historial para comparar';

  @override
  String get deltaNoEntries => 'Registra tu peso para ver tu progreso';

  @override
  String get deltaComingSoon =>
      'La comparación semanal llegará en unos días más';

  @override
  String get welcomeBack => 'Bienvenido de nuevo';

  @override
  String get welcomeBackMessage =>
      'Bienvenido de nuevo. Tu tendencia está lista cuando tú lo estés.';

  @override
  String get welcomeBackLongAbsenceNote =>
      'La tendencia refleja tu último registro. Registra hoy para continuar.';

  @override
  String get keepLogging => 'Sigue registrando';

  @override
  String get startTracking => 'Comenzar seguimiento';

  @override
  String get dashboardEarlyTrendLabel => 'Tendencia inicial';

  @override
  String get dashboardEarlyTrendSubtext =>
      'Sigue registrando — tu tendencia se vuelve más precisa cada día.';

  @override
  String get dashboardNoComparisonYet =>
      'La comparación semanal llegará pronto.';

  @override
  String get startingWeightLabel => 'Peso inicial';

  @override
  String get trendPendingLabel => 'Tendencia pendiente';

  @override
  String get signInWithGoogle => 'Continuar con Google';

  @override
  String get onboardingWelcomeTitle => 'Conoce tu peso de tendencia';

  @override
  String get onboardingWelcomeBody =>
      'Los pesajes diarios son imprecisos. Skalio te muestra la señal real — tu peso de tendencia suavizado.';

  @override
  String get onboardingGoalLabel => 'Mi objetivo es';

  @override
  String get goalLose => 'Bajar de peso';

  @override
  String get goalGain => 'Subir de peso';

  @override
  String get goalMaintain => 'Mantener el peso';

  @override
  String get unitMetric => 'kg';

  @override
  String get unitImperial => 'lbs';

  @override
  String get dashboardTrendLabel => 'Peso de tendencia';

  @override
  String get dashboardRawLabel => 'Hoy';

  @override
  String get logWeightButton => 'Registrar peso';

  @override
  String get logConfirmationTitle => '¡Registrado!';

  @override
  String get settingsTitle => 'Ajustes';

  @override
  String get settingsAccountSection => 'Cuenta';

  @override
  String get settingsDataSection => 'Datos';

  @override
  String get signOut => 'Cerrar sesión';

  @override
  String get tipJarTitle => 'Apoya Skalio';

  @override
  String get tipConfirmationTitle => '¡Gracias!';

  @override
  String get proLabel => 'Pro';

  @override
  String get emptyStateDashboardTitle => 'Tu tendencia comienza aquí';

  @override
  String get emptyStateDashboardSubtitle =>
      'Registra tu peso cada mañana. Tu tendencia aparecerá en unos días.';

  @override
  String get emptyStateDashboardAction => 'Registrar el peso de hoy';

  @override
  String get emptyStateLogbookTitle => 'Sin registros aún';

  @override
  String get emptyStateLogbookSubtitle =>
      'Tu historial de peso aparecerá aquí.';

  @override
  String get emptyStateLogbookAction => 'Registrar peso';

  @override
  String get emptyStateGraphTitle => 'Aún no hay suficientes datos';

  @override
  String get emptyStateGraphSubtitle =>
      'Registra al menos 3–5 días para ver tu tendencia.';

  @override
  String chartTooltipTrend(String weight) {
    return 'Tendencia: $weight';
  }

  @override
  String chartTooltipScale(String weight) {
    return 'Báscula: $weight';
  }

  @override
  String get chartRange1M => '1M';

  @override
  String get chartRange3M => '3M';

  @override
  String get chartRangeAll => 'Todo';

  @override
  String get notificationReminderBody =>
      'Hora de pesarte. Tu tendencia te espera.';

  @override
  String get notificationsForceCloseWarning =>
      'Las notificaciones pueden no funcionar si la app está forzada a cerrar.';

  @override
  String get healthConnectDisconnectedBanner =>
      'Health Connect desconectado. Toca para reconectar.';

  @override
  String get deleteAccountTitle => '¿Eliminar cuenta?';

  @override
  String deleteAccountConfirmBody(int count) {
    return 'Esto elimina permanentemente tu cuenta y todos tus $count registros de peso. No se puede deshacer.';
  }

  @override
  String get deleteAccountExportFirst => 'Exporta tus datos primero';

  @override
  String get deleteAccountTypeToConfirm => 'ELIMINAR';

  @override
  String importDetectedUnit(String unit) {
    return 'Detectamos estos valores como $unit. ¿Es correcto?';
  }

  @override
  String importDuplicatesFound(int count) {
    return '$count registros ya existen para estas fechas. ¿Mantener los existentes o reemplazar?';
  }

  @override
  String get importLimitExceeded =>
      'Este archivo tiene demasiadas entradas. Divídelo en archivos de 3.650 entradas o menos.';
}
