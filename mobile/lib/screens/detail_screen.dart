import 'package:flutter/material.dart';

class DetailScreen extends StatelessWidget {
  const DetailScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // 1. MENANGKAP DATA: Mengambil data arguments yang dikirim dari Dashboard
    final Map<String, dynamic> args = 
        (ModalRoute.of(context)?.settings.arguments as Map<String, dynamic>?) ?? {
      'title': 'Glow & Grace Product',
      'price': 'Rp 0',
      'desc': 'Deskripsi produk belum tersedia untuk saat ini.',
      'icon': Icons.spa,
    };

    return Scaffold(
      backgroundColor: Colors.white,
      body: Column(
        children: [
          // BAGIAN ATAS: Header Visual dengan Ikon Dinamis
          Stack(
            children: [
              Container(
                height: 350,
                width: double.infinity,
                decoration: BoxDecoration(
                  color: Colors.pink[50],
                  borderRadius: const BorderRadius.only(
                    bottomLeft: Radius.circular(50),
                    bottomRight: Radius.circular(50),
                  ),
                ),
                child: Center(
                  child: Hero(
                    tag: args['title'], // Animasi Hero jika ingin dikembangkan
                    child: Icon(
                      args['icon'], 
                      size: 160, 
                      color: Colors.pinkAccent
                    ),
                  ),
                ),
              ),
              // Tombol Kembali (Back Button) yang estetik
              SafeArea(
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: CircleAvatar(
                    backgroundColor: Colors.white,
                    child: IconButton(
                      icon: const Icon(Icons.arrow_back_ios_new, color: Colors.pinkAccent, size: 20),
                      onPressed: () => Navigator.pop(context),
                    ),
                  ),
                ),
              ),
            ],
          ),

          // BAGIAN BAWAH: Detail Informasi Produk
          Expanded(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 25, vertical: 30),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Judul dan Ikon Favorit
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          args['title'], 
                          style: const TextStyle(
                            fontSize: 28, 
                            fontWeight: FontWeight.bold,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                      const Icon(Icons.favorite, color: Colors.pinkAccent, size: 30),
                    ],
                  ),
                  const SizedBox(height: 10),

                  // Harga Produk
                  Text(
                    args['price'], 
                    style: const TextStyle(
                      fontSize: 22, 
                      color: Colors.pinkAccent, 
                      fontWeight: FontWeight.bold
                    ),
                  ),
                  const SizedBox(height: 25),

                  // Subjudul Deskripsi
                  const Text(
                    "Deskripsi Produk", 
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),

                  // Isi Deskripsi Dinamis
                  Text(
                    args['desc'], 
                    style: TextStyle(
                      color: Colors.grey[600], 
                      fontSize: 16, 
                      height: 1.6,
                    ),
                  ),

                  const Spacer(),

                  // TOMBOL AKSI: Chat & Beli
                  Row(
                    children: [
                      // Tombol Chat sederhana
                      Container(
                        padding: const EdgeInsets.all(15),
                        decoration: BoxDecoration(
                          border: Border.all(color: Colors.pinkAccent),
                          borderRadius: BorderRadius.circular(15),
                        ),
                        child: const Icon(Icons.chat_bubble_outline, color: Colors.pinkAccent),
                      ),
                      const SizedBox(width: 15),
                      // Tombol Beli Sekarang
                      Expanded(
                        child: ElevatedButton(
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.pinkAccent,
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(vertical: 18),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(15),
                            ),
                            elevation: 4,
                          ),
                          onPressed: () {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(
                                content: Text("Berhasil memesan ${args['title']}!"),
                                backgroundColor: Colors.pinkAccent,
                                behavior: SnackBarBehavior.floating,
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                              ),
                            );
                          },
                          child: const Text(
                            "BELI SEKARANG", 
                            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}