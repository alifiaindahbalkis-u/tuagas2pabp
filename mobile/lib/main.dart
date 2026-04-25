import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import './providers/auth_provider.dart';
import './screens/login_screen.dart';
import './screens/dashboard_screen.dart';
import './screens/detail_screen.dart'; // 1. Tambahkan import detail_screen

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider()),
      ],
      child: const MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Glow & Grace Mobile',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        // Tema warna pink estetik khas brand kamu
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.pinkAccent),
        useMaterial3: true,
      ),
      
      // Halaman awal saat aplikasi dibuka
      initialRoute: '/',

      // Daftar rute navigasi aplikasi
      routes: {
        '/': (context) => const LoginScreen(),
        '/dashboard': (context) => const DashboardScreen(),
        '/detail': (context) => const DetailScreen(), // 2. Daftarkan rute detail di sini
      },
    );
  }
}