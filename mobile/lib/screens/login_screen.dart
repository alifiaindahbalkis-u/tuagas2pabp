import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final authProvider = Provider.of<AuthProvider>(context);

    return Scaffold(
      appBar: AppBar(title: const Text("Glow & Grace Login")),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text("Selamat Datang di Glow & Grace", 
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: Colors.pinkAccent)),
            const SizedBox(height: 30),
            TextField(
              controller: _emailController,
              decoration: const InputDecoration(labelText: "Email", border: OutlineInputBorder()),
            ),
            const SizedBox(height: 15),
            TextField(
              controller: _passwordController,
              decoration: const InputDecoration(labelText: "Password", border: OutlineInputBorder()),
              obscureText: true,
            ),
            const SizedBox(height: 30),
            authProvider.isLoading
                ? const CircularProgressIndicator()
                : ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.pinkAccent, 
                      foregroundColor: Colors.white,
                      minimumSize: const Size(double.infinity, 50), // Membuat tombol lebih lebar dan pas
                    ),
                    onPressed: () async {
                      final success = await authProvider.login(
                        _emailController.text,
                        _passwordController.text,
                      );

                      if (success) {
                        // 1. Tampilkan Pesan Berhasil
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(
                            content: Text("Login Berhasil! Token disimpan."),
                            backgroundColor: Colors.green,
                          ),
                        );

                        // 2. TAMBAHAN: Navigasi ke Dashboard
                        // Kita gunakan pushReplacementNamed agar user tidak bisa balik ke login pakai tombol back HP
                        Navigator.pushReplacementNamed(context, '/dashboard');
                        
                      } else {
                        // Tampilkan Pesan Gagal
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(
                            content: Text("Login Gagal! Cek email/password atau server."),
                            backgroundColor: Colors.red,
                          ),
                        );
                      }
                    },
                    child: const Text("LOGIN"),
                  ),
          ],
        ),
      ),
    );
  }
}