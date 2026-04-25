import 'package:flutter/material.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        title: const Text("Glow & Grace", 
          style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
        backgroundColor: Colors.pinkAccent,
        elevation: 0,
        actions: [
          IconButton(
            icon: const Icon(Icons.logout, color: Colors.white),
            onPressed: () {
              Navigator.pushReplacementNamed(context, '/');
            },
          )
        ],
      ),
      body: SingleChildScrollView(
        // Scroll utama untuk seluruh halaman
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // HEADER BANNER
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(25),
              decoration: const BoxDecoration(
                color: Colors.pinkAccent,
                borderRadius: BorderRadius.only(
                  bottomLeft: Radius.circular(40),
                  bottomRight: Radius.circular(40),
                ),
              ),
              child: const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("Halo, Alifia!", 
                    style: TextStyle(color: Colors.white, fontSize: 26, fontWeight: FontWeight.bold)),
                  SizedBox(height: 8),
                  Text("Temukan rahasia kecantikanmu hari ini di Glow & Grace.", 
                    style: TextStyle(color: Colors.white70, fontSize: 16)),
                ],
              ),
            ),

            // SEKSI KATEGORI
            const Padding(
              padding: EdgeInsets.only(left: 20, top: 25, bottom: 15),
              child: Text("Kategori Produk", 
                style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            ),

            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(), // Agar tidak bentrok dengan scroll utama
              crossAxisCount: 2,
              padding: const EdgeInsets.symmetric(horizontal: 20),
              mainAxisSpacing: 15,
              crossAxisSpacing: 15,
              children: [
                _buildMenuCard(
                  context, Icons.face, "Skincare", Colors.pink[100]!,
                  "Rangkaian perawatan wajah mulai dari cleanser hingga moisturizer untuk kulit sehat.",
                  "Mulai Rp 125.000"
                ),
                _buildMenuCard(
                  context, Icons.brush, "Makeup", Colors.orange[100]!,
                  "Tonjolkan kecantikanmu dengan koleksi lipstik, foundation, dan palet warna terbaru.",
                  "Mulai Rp 85.000"
                ),
                _buildMenuCard(
                  context, Icons.spa, "Body Care", Colors.green[100]!,
                  "Manjakan tubuhmu dengan body butter dan scrub organik yang menenangkan.",
                  "Mulai Rp 95.000"
                ),
                _buildMenuCard(
                  context, Icons.favorite, "Best Seller", Colors.red[100]!,
                  "Daftar produk yang paling banyak dicintai oleh komunitas Glow & Grace.",
                  "Promo Spesial"
                ),
              ],
            ),

            // SEKSI PRODUK TERLARIS (DENGAN HORIZONTAL SCROLL)
            const Padding(
              padding: EdgeInsets.only(left: 20, top: 30, bottom: 15),
              child: Text("Produk Terlaris", 
                style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            ),

            SizedBox(
              height: 220,
              child: ListView(
                scrollDirection: Axis.horizontal,
                physics: const BouncingScrollPhysics(), // Menambah sensitivitas scroll di emulator
                padding: const EdgeInsets.symmetric(horizontal: 20),
                children: [
                  _buildProductCard(
                    context, "Sunscreen SPF 50", "Rp 75.000", "⭐ 4.9", 
                    "Pelindung matahari ringan yang tidak lengket, cocok untuk aktivitas luar ruangan.",
                    Icons.wb_sunny_outlined
                  ),
                  _buildProductCard(
                    context, "Glow Serum", "Rp 120.000", "⭐ 5.0", 
                    "Serum pencerah dengan konsentrasi tinggi untuk menyamarkan noda hitam.",
                    Icons.auto_awesome_outlined
                  ),
                  _buildProductCard(
                    context, "Moisturizer Gel", "Rp 85.000", "⭐ 4.8", 
                    "Menjaga kelembapan kulit hingga 24 jam dengan tekstur gel yang menyegarkan.",
                    Icons.water_drop_outlined
                  ),
                  _buildProductCard(
                    context, "Face Wash", "Rp 45.000", "⭐ 4.7", 
                    "Pembersih wajah lembut yang menjaga pH kulit tetap seimbang.",
                    Icons.clean_hands_outlined
                  ),
                ],
              ),
            ),
            
            const SizedBox(height: 30),
          ],
        ),
      ),
    );
  }

  // Widget Kartu Kategori
  Widget _buildMenuCard(BuildContext context, IconData icon, String title, Color color, String desc, String price) {
    return GestureDetector(
      onTap: () {
        Navigator.pushNamed(context, '/detail', arguments: {
          'title': title,
          'price': price,
          'desc': desc,
          'icon': icon,
        });
      },
      child: Container(
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(25),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 10,
              offset: const Offset(0, 5),
            ),
          ],
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 45, color: Colors.pinkAccent),
            const SizedBox(height: 12),
            Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          ],
        ),
      ),
    );
  }

  // Widget Kartu Produk Terlaris
  Widget _buildProductCard(BuildContext context, String name, String price, String rating, String desc, IconData icon) {
    return GestureDetector(
      onTap: () {
        Navigator.pushNamed(context, '/detail', arguments: {
          'title': name,
          'price': price,
          'desc': desc,
          'icon': icon,
        });
      },
      child: Container(
        width: 160,
        margin: const EdgeInsets.only(right: 18, bottom: 10),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.pink[50]!),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.03),
              blurRadius: 8,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 55, color: Colors.pinkAccent),
            const SizedBox(height: 12),
            Text(name, style: const TextStyle(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
            const SizedBox(height: 4),
            Text(price, style: const TextStyle(color: Colors.pinkAccent, fontSize: 13, fontWeight: FontWeight.w600)),
            const SizedBox(height: 4),
            Text(rating, style: const TextStyle(fontSize: 11, color: Colors.grey)),
          ],
        ),
      ),
    );
  }
}