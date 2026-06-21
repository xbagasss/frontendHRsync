# 5.2 Tabel Hasil Pengujian Sistem

Tabel 5.2 Hasil Pengujian Sistem (Aplikasi HRSync v1.5.0)

| No | Fitur yang Diuji | Skenario Pengujian | Input | Output yang Diharapkan | Output Aktual | Status |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Login** | Memasukkan NIK dan password yang valid | NIK dan Password valid | Pengguna berhasil masuk ke dalam sistem (Home) | Pengguna berhasil masuk ke sistem | Berhasil |
| 2 | **Login** | Memasukkan NIK valid dan password salah | NIK valid, Password salah | Sistem menolak dan menampilkan pesan error | Sistem menampilkan notifikasi salah password | Berhasil |
| 3 | **Login** | Membiarkan form kosong saat login | Klik tombol Login | Sistem memunculkan peringatan wajib diisi | Pesan peringatan wajib isi ditampilkan | Berhasil |
| 4 | **Absensi Masuk** | Melakukan Check-in dengan GPS menyala | Klik tombol Absen Masuk & Selfie | Lokasi terekam, data terkirim, muncul notif sukses | Absen terekam dan notifikasi muncul | Berhasil |
| 5 | **Absensi Pulang** | Melakukan Check-out dengan GPS menyala | Klik tombol Absen Pulang & Selfie | Lokasi terekam, status berubah jadi pulang | Absen pulang berhasil tersimpan | Berhasil |
| 6 | **Absensi (Error)** | Melakukan absen saat GPS dimatikan | Klik tombol Absen Masuk/Pulang | Muncul peringatan pemblokiran & disuruh buka pengaturan | Pop-up peringatan menyalakan GPS tampil | Berhasil |
| 7 | **Pengajuan Cuti** | Membuat pengajuan cuti baru | Jenis cuti, Tanggal, & Alasan Cuti | Formulir terkirim dan status pengajuan menjadi "Pending" | Pengajuan cuti berhasil dibuat & status "Pending" | Berhasil |
| 8 | **Pengajuan Cuti** | Tidak mengisi kolom wajib (Tanggal/Alasan) | Klik Ajukan Cuti tanpa diisi | Form ditolak, muncul tulisan field wajib diisi | Validasi error muncul dengan benar | Berhasil |
| 9 | **Riwayat Cuti** | Membuka daftar histori riwayat cuti | Membuka tab Cuti | Detail daftar pengajuan terdahulu ditampilkan | Daftar cuti tampil dengan benar | Berhasil |
| 10 | **Pengajuan Lembur** | Mengajukan lembur (Overtime) baru | Tanggal, Jam Mulai, Akhir, & Alasan | Form terkirim ke HRD dengan sukses | Form lembur masuk ke database sistem | Berhasil |
| 11 | **Slip Gaji** | Melihat slip gaji (Salary) per bulan | Membuka tab Gaji | Detail rincian potonganan dan total gaji tampil | Tampilan rincian nominal gaji valid | Berhasil |
| 12 | **Riwayat Kehadiran**| Membuka histori riwayat absen per bulan | Membuka tab Histori Absen | Kalender atau daftar rincian riwayat tampil | Rincian data masuk/keluar harian tampil | Berhasil |
| 13 | **Profile** | Melihat detail identitas pengguna | Membuka menu user | Nama, Jabatan, & Divisi ditampilkan sesuai akun | Detail profil tampil dengan benar | Berhasil |
| 14 | **Logout** | Keluar dari akun saat ini | Klik tombol Keluar | Sesi terhapus dan kembali ke halaman Login awal | Halaman dikembalikan ke form Login | Berhasil |
