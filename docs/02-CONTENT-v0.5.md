# Konten Pembaruan v0.5 — Website AVITEK KUKM (ID/EN)


> **Status 13 Des 2026:** semua teks berlabel **Rumusan web** di dokumen ini, beserta perubahan Kebijakan Privasi untuk minat pelatihan, **sudah disetujui pengurus**. Teks EN tetap berstatus draf sampai ditinjau penutur fasih (T-22).
Versi baca dari `messages-patch/id.json` dan `messages-patch/en.json`. Ketiganya dibangun dari sumber yang sama, jadi isinya sinkron.

**Sumber utama:** **[P1]** dokumen *Penjelasan Singkat Asosiasi Inovasi Teknologi Koperasi dan UKM (AVITEK KUKM)* dari pengurus (diterima 13 Des 2026).

**Label status:**
| Label | Arti | Tindakan |
|---|---|---|
| Terverifikasi | Isinya diambil dari [P1], diringkas tanpa mengubah makna | Boleh tayang |
| **Rumusan web** | Judul, pengantar, atau kalimat yang saya rumuskan agar enak dibaca di web | **Cek cepat oleh pengurus** sebelum tayang |
| UI | Teks antarmuka | Boleh tayang |
| ⚠️ Menunggu data | Placeholder | Jangan tayang |

> Semua teks EN adalah **draf terjemahan Claude** dan belum ditinjau penutur fasih, sama seperti v0.4.

**Istilah resmi EN yang dipakai** (konfirmasi bila pengurus punya versi lain):
| ID | EN |
|---|---|
| Kementerian Koperasi | Ministry of Cooperatives |
| Kementerian UMKM | Ministry of Micro, Small and Medium Enterprises (Ministry of MSMEs) |
| Kementerian Perindustrian | Ministry of Industry |
| PIDI 4.0 (Pusat Industri Digital Indonesia 4.0) | PIDI 4.0 (Indonesia Digital Industry Center 4.0) |
| KADIN | KADIN (Indonesian Chamber of Commerce and Industry) |
| APINDO | APINDO (Employers' Association of Indonesia) |
| PII | PII (Institution of Engineers Indonesia) |
| PKS (Perjanjian Kerja Sama) | cooperation agreement |

## Yang SENGAJA tidak dimasukkan dari [P1]

| Isi di [P1] | Alasan tidak ditayangkan | Pengganti di web |
|---|---|---|
| Contoh barter: koperasi perikanan Korea memberi baterai, koperasi nelayan Indonesia memberi ikan segar dengan harga sangat bersaing | Masih gagasan penjajakan, belum ada kesepakatan. Kalau dipublikasikan, bisa dibaca sebagai komitmen pihak Korea. | Disebut umum: "penjajakan business matching… misalnya di sektor perikanan, peternakan, dan pertanian" |
| "Korea penghasil sapi terbanyak no. 5 di dunia" | **Tidak akurat.** Populasi sapi Korea Selatan berada di sekitar peringkat 60 dunia, dan Korea adalah pengimpor daging sapi neto. | Tidak disebut |
| "Sertifikat inovasi yang nantinya bisa dijadikan agunan kredit seperti di Korea Selatan" | Di Korea, sertifikasi Inno-Biz memberi akses ke **penjaminan dan pembiayaan preferensial** (lewat KIBO), bukan agunan langsung. Di Indonesia, skema seperti ini butuh dukungan bank/OJK. | "Kajian sertifikat inovasi yang dapat mendukung akses pembiayaan, belajar dari praktik di Korea Selatan" |
| "perpanjangan tangan" (Kemenkop & Kemen UMKM) | Istilah informal | "mitra pelaksana program pemerintah" |

---

## A. Tujuan perkumpulan

Halaman `/tentang` (bagian baru). Sumber: [P1] Tujuan a–d.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `aboutGoals.kicker` | Tujuan perkumpulan | Our goals | UI |
| `aboutGoals.title` | Empat tujuan AVITEK KUKM | AVITEK KUKM's four goals | **Rumusan web** |
| `aboutGoals.intro` | Tujuan ini dirumuskan para pendiri sebagai arah kerja asosiasi. | These goals were set by the founders to guide the association's work. | **Rumusan web** |
| `aboutGoals.items.0.title` | Mendorong transformasi digital koperasi dan UKM | Drive the digital transformation of cooperatives and SMEs | Terverifikasi |
| `aboutGoals.items.0.text` | Mendorong dan memfasilitasi adopsi smart factory, Industry 4.0, IoT, AI, otomasi, dan teknologi terkini lainnya untuk meningkatkan produktivitas, efisiensi, kualitas produk, dan daya saing di pasar nasional maupun global. | Encourage and facilitate the adoption of smart factories, Industry 4.0, IoT, AI, automation, and other current technologies to raise productivity, efficiency, product quality, and competitiveness in national and global markets. | Terverifikasi |
| `aboutGoals.items.1.title` | Menjadi platform kolaborasi teknologi Indonesia dengan negara lain, terutama Korea Selatan | Be a platform for technology collaboration between Indonesia and other countries, especially South Korea | Terverifikasi |
| `aboutGoals.items.1.text` | Menjadi wadah kolaborasi koperasi dan UKM Indonesia, pemerintah, perguruan tinggi, industri, penyedia teknologi, serta mitra Korea Selatan atau negara lain untuk mengembangkan, mengadopsi, dan mereplikasi teknologi dan praktik baik smart factory. | Bring together Indonesian cooperatives and SMEs, government, universities, industry, technology providers, and partners from South Korea and other countries to develop, adopt, and replicate smart factory technology and best practices. | Terverifikasi |
| `aboutGoals.items.2.title` | Membangun ekosistem dan pusat pembelajaran smart factory | Build a smart factory learning ecosystem and hub | Terverifikasi |
| `aboutGoals.items.2.text` | Mengembangkan pembelajaran dan pendampingan melalui pelatihan, sertifikasi, konsultasi, knowledge sharing, demonstration factory/living lab, dan transfer teknologi, agar koperasi dan UKM bertransformasi secara bertahap dan berkelanjutan. | Develop learning and mentoring through training, certification, consulting, knowledge sharing, demonstration factories/living labs, and technology transfer, so cooperatives and SMEs can transform step by step and sustainably. | Terverifikasi |
| `aboutGoals.items.3.title` | Memperkuat inovasi, standardisasi, dan kebijakan teknologi | Strengthen innovation, standards, and technology policy | Terverifikasi |
| `aboutGoals.items.3.text` | Mendorong riset terapan, inovasi, standardisasi, model implementasi smart factory, serta rekomendasi kebijakan bagi pemerintah dan pemangku kepentingan untuk memperluas penerapannya di koperasi dan UKM Indonesia. | Promote applied research, innovation, standardization, smart factory implementation models, and policy recommendations for government and stakeholders to widen adoption among Indonesia's cooperatives and SMEs. | Terverifikasi |

## B. Fungsi perkumpulan

Halaman `/tentang` dan **mengganti** bagian "Program strategis / Empat bidang kerja" di beranda (yang dulu berstatus Usulan). Sumber: [P1] Fungsi a–d.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `aboutFunctions.kicker` | Fungsi perkumpulan | What we do | UI |
| `aboutFunctions.title` | Empat fungsi AVITEK KUKM | AVITEK KUKM's four functions | **Rumusan web** |
| `aboutFunctions.intro` | Cara AVITEK menjalankan tujuannya sehari-hari. | How AVITEK puts its goals into practice. | **Rumusan web** |
| `aboutFunctions.items.0.role` | Akselerator | Accelerator | **Rumusan web** |
| `aboutFunctions.items.0.title` | Fasilitasi dan akselerasi teknologi | Technology facilitation and acceleration | Terverifikasi |
| `aboutFunctions.items.0.text` | Mempercepat adopsi smart factory, AI, IoT, otomasi, dan digitalisasi sesuai kebutuhan dan tingkat kesiapan tiap anggota. | Speeding up the adoption of smart factories, AI, IoT, automation, and digitalization to fit each member's needs and readiness. | Terverifikasi |
| `aboutFunctions.items.1.role` | Penghubung | Connector | **Rumusan web** |
| `aboutFunctions.items.1.title` | Kolaborasi dan transfer teknologi | Collaboration and technology transfer | Terverifikasi |
| `aboutFunctions.items.1.text` | Menghubungkan koperasi, UKM, pemerintah, perguruan tinggi, industri, penyedia teknologi, dan mitra luar negeri untuk business matching, transfer teknologi, dan berbagi praktik baik. | Connecting cooperatives, SMEs, government, universities, industry, technology providers, and overseas partners for business matching, technology transfer, and sharing best practices. | Terverifikasi |
| `aboutFunctions.items.2.role` | Penguat kapasitas | Capacity builder | **Rumusan web** |
| `aboutFunctions.items.2.title` | Pengembangan kapasitas dan pendampingan | Capacity building and mentoring | Terverifikasi |
| `aboutFunctions.items.2.text` | Pelatihan, sertifikasi, konsultasi, pendampingan, dan knowledge sharing bagi pengurus koperasi, pelaku UKM, tenaga teknis, dan pendamping. | Training, certification, consulting, mentoring, and knowledge sharing for cooperative boards, SME owners, technical staff, and facilitators. | Terverifikasi |
| `aboutFunctions.items.3.role` | Penggerak ekosistem | Ecosystem builder | **Rumusan web** |
| `aboutFunctions.items.3.title` | Advokasi, inovasi, dan pengembangan ekosistem | Advocacy, innovation, and ecosystem development | Terverifikasi |
| `aboutFunctions.items.3.text` | Riset terapan, standardisasi, model smart factory, dan rekomendasi kebijakan, sekaligus mendukung replikasi dan keberlanjutan hasil hibah ODA Korea Selatan dan hibah lainnya di berbagai daerah. | Applied research, standards, smart factory models, and policy recommendations, while helping replicate and sustain the results of South Korean ODA and other grants across Indonesia. | Terverifikasi |

## C. Anggota awal

Halaman `/tentang` dan ringkasannya di beranda. Sumber: [P1] Anggota awal.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `membership.kicker` | Anggota awal | Founding membership | UI |
| `membership.title` | Siapa saja yang membentuk AVITEK | Who makes up AVITEK | **Rumusan web** |
| `membership.intro` | Anggota awal mempertemukan kampus, pemerintah, dunia usaha, mitra Korea, dan penerima manfaat proyek ODA. | Our founding members bring together universities, government, business, Korean partners, and ODA project beneficiaries. | **Rumusan web** |
| `membership.items.0.value` | 15 | 15 | Terverifikasi |
| `membership.items.0.label` | Pendiri | Founders | Terverifikasi |
| `membership.items.0.text` | Dari BINUS University, Kementerian Koperasi, Kementerian UMKM, KADIN, APINDO, dan pelaku usaha | From BINUS University, the Ministry of Cooperatives, the Ministry of MSMEs, KADIN, APINDO, and business owners | Terverifikasi |
| `membership.items.1.value` | 4 | 4 | Terverifikasi |
| `membership.items.1.label` | Penasihat Kehormatan Internasional | International Honorary Advisors | Terverifikasi |
| `membership.items.1.text` | Warga negara Korea Selatan | South Korean nationals | Terverifikasi |
| `membership.items.2.value` | 10 | 10 | Terverifikasi |
| `membership.items.2.label` | Koperasi | Cooperatives | Terverifikasi |
| `membership.items.2.text` | Penerima manfaat proyek ODA Smart Factory | Beneficiaries of the Smart Factory ODA project | Terverifikasi |
| `membership.items.3.value` | 20 | 20 | Terverifikasi |
| `membership.items.3.label` | UKM | SMEs | Terverifikasi |
| `membership.items.3.text` | Penerima manfaat proyek ODA Smart Factory | Beneficiaries of the Smart Factory ODA project | Terverifikasi |

## D. Status legal

Footer atau `/tentang`. Sumber: [P1] Program terlaksana no. 1.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `legal.status` | Status badan hukum: akta notaris pendirian perkumpulan sedang dalam tahap penyelesaian. | Legal status: the notarial deed establishing the association is being finalized. | Terverifikasi |

## E. Penasihat Kehormatan Internasional

Halaman `/tentang/pendiri` (bagian baru) atau `/tentang/penasihat`. Nama belum ada.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `advisors.kicker` | Penasihat | Advisors | UI |
| `advisors.title` | Penasihat Kehormatan Internasional | International Honorary Advisors | Terverifikasi |
| `advisors.intro` | Empat penasihat dari Korea Selatan mendampingi arah kerja sama internasional AVITEK. | Four advisors from South Korea guide AVITEK's international cooperation. | **Rumusan web** |
| `advisors.pending` | Profil penasihat menyusul setelah data dan persetujuan lengkap. | Advisor profiles will follow once details and consent are complete. | UI |

## F. Program (terlaksana dan rencana)

Halaman baru `/program` (`/en/programs`), dan **mengganti** "Lima langkah awal" di beranda. Sumber: [P1] Program no. 1–12.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `programs.kicker` | Program | Programs | UI |
| `programs.title` | Dari peluncuran ke pelaksanaan | From launch to delivery | **Rumusan web** |
| `programs.intro` | Apa yang sudah dikerjakan AVITEK dan apa yang sedang direncanakan. | What AVITEK has done so far, and what is planned next. | **Rumusan web** |
| `programs.doneTitle` | Sudah terlaksana | Done | UI |
| `programs.done.0.title` | Pembentukan perkumpulan | Establishing the association | Terverifikasi |
| `programs.done.0.text` | AVITEK KUKM dibentuk dengan akta notaris, yang saat ini dalam tahap penyelesaian. | AVITEK KUKM was established by notarial deed, which is now being finalized. | Terverifikasi |
| `programs.done.1.title` | Peluncuran bersama Menteri Koperasi | Launch with the Minister of Cooperatives | Terverifikasi |
| `programs.done.1.text` | Diluncurkan bersama Menteri Koperasi RI Ferry Juliantono pada 3 November 2026, bersamaan dengan penutupan proyek ODA Smart Factory, dihadiri Duta Besar Korea Selatan dan Chairman INNOBIZ Association. | Launched with Indonesia's Minister of Cooperatives, Ferry Juliantono, on 3 November 2026 at the closing of the Smart Factory ODA project, attended by the South Korean Ambassador and the Chairman of the INNOBIZ Association. | Terverifikasi |
| `programs.done.2.title` | MoU dengan INNOBIZ Association | MoU with the INNOBIZ Association | Terverifikasi |
| `programs.done.2.text` | Penandatanganan nota kesepahaman dengan INNOBIZ Association, Korea Selatan. | Signing of a memorandum of understanding with the INNOBIZ Association, South Korea. | Terverifikasi |
| `programs.plannedTitle` | Rencana program | Planned programs | UI |
| `programs.plannedNote` | Semua butir di bawah masih rencana dan belum berjalan. | Everything below is still planned and not yet under way. | UI |
| `programs.groups.0.title` | Kemitraan kelembagaan | Institutional partnerships | **Rumusan web** |
| `programs.groups.0.items.0` | PKS dengan Kementerian Koperasi dan Kementerian UMKM agar AVITEK menjadi mitra pelaksana program pemerintah. | Cooperation agreements with the Ministry of Cooperatives and the Ministry of MSMEs so AVITEK can act as an implementing partner for government programs. | Terverifikasi |
| `programs.groups.0.items.1` | PKS dengan BINUS @Bekasi untuk penggunaan Smart Factory Training Center (SFTC). | A cooperation agreement with BINUS @Bekasi to use the Smart Factory Training Center (SFTC). | Terverifikasi |
| `programs.groups.0.items.2` | MoU dengan Kementerian Perindustrian untuk memakai PIDI 4.0 sebagai tempat pelatihan koperasi dan UKM. | An MoU with the Ministry of Industry to use PIDI 4.0 as a training venue for cooperatives and SMEs. | Terverifikasi |
| `programs.groups.0.items.3` | MoU dengan KADIN, APINDO, dan PII untuk memperluas jangkauan program. | MoUs with KADIN, APINDO, and PII to widen the programs' reach. | Terverifikasi |
| `programs.groups.1.title` | Business matching internasional | International business matching | **Rumusan web** |
| `programs.groups.1.items.0` | Penjajakan business matching dengan koperasi dan UKM di Korea Selatan, Tiongkok, dan Jepang, misalnya di sektor perikanan, peternakan, dan pertanian. | Exploring business matching with cooperatives and SMEs in South Korea, China, and Japan, for example in fisheries, livestock, and agriculture. | **Rumusan web** |
| `programs.groups.2.title` | Pelatihan dan sertifikasi | Training and certification | **Rumusan web** |
| `programs.groups.2.items.0` | Pelatihan smart factory di SFTC dengan materi yang sudah siap untuk empat level peserta. | Smart factory training at the SFTC, with ready-made material for four participant levels. | Terverifikasi |
| `programs.groups.2.items.1` | Modul pelatihan tambahan sesuai kebutuhan koperasi dan UKM, misalnya PLC. | Further training modules based on cooperative and SME needs, such as PLC. | Terverifikasi |
| `programs.groups.2.items.2` | Sertifikasi kompetensi smart factory dan teknologi terkini untuk meningkatkan daya saing koperasi dan UKM. | Competency certification in smart factory and current technologies to raise the competitiveness of cooperatives and SMEs. | Terverifikasi |
| `programs.groups.3.title` | Akses pembiayaan inovasi | Access to innovation finance | **Rumusan web** |
| `programs.groups.3.items.0` | Kajian sertifikat inovasi yang dapat mendukung akses pembiayaan, belajar dari praktik di Korea Selatan. | Studying an innovation certificate that could support access to finance, drawing on practice in South Korea. | **Rumusan web** |

## G. Pelatihan smart factory 4 level

Bagian di `/program` (anchor `#pelatihan`) dan ringkasan di beranda. Sumber: [P1] Rencana no. 9.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `training.kicker` | Pelatihan smart factory | Smart factory training | UI |
| `training.title` | Satu kurikulum, empat level peserta | One curriculum, four participant levels | **Rumusan web** |
| `training.intro` | Materi pelatihan di Smart Factory Training Center sudah siap untuk setiap peran di koperasi dan UKM. | Training material at the Smart Factory Training Center is ready for every role in a cooperative or SME. | Terverifikasi |
| `training.status` | Jadwal kelas akan diumumkan. | Class dates will be announced. | UI |
| `training.levels.0.title` | CEO | CEO | Terverifikasi |
| `training.levels.0.text` | Pemilik dan pimpinan usaha yang memutuskan arah transformasi. | Owners and leaders who set the direction of transformation. | **Rumusan web** |
| `training.levels.1.title` | Tim strategis | Strategy team | Terverifikasi |
| `training.levels.1.text` | Tim pengembangan yang menyusun peta jalan bersama CEO. | The development team that builds the roadmap with the CEO. | **Rumusan web** |
| `training.levels.2.title` | Supervisor | Supervisors | Terverifikasi |
| `training.levels.2.text` | Pengawas produksi yang memimpin perubahan di lantai pabrik. | Production supervisors who lead change on the factory floor. | **Rumusan web** |
| `training.levels.3.title` | Operator dan teknisi | Operators and technicians | Terverifikasi |
| `training.levels.3.text` | Pelaksana yang mengoperasikan dan merawat sistem sehari-hari. | Staff who run and maintain the systems day to day. | **Rumusan web** |

## H. Rekap peluncuran

**Mengganti** "Acara terdekat" di beranda, karena acara 3 Nov sudah lewat. Rundown lama tetap ada di balik tombol.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `launchRecap.kicker` | Peluncuran | Launch | UI |
| `launchRecap.title` | AVITEK KUKM resmi diluncurkan | AVITEK KUKM has launched | Terverifikasi |
| `launchRecap.text` | Pada 3 November 2026, AVITEK KUKM diluncurkan bersama Menteri Koperasi RI Ferry Juliantono di Auditorium Lantai 2 Kementerian Koperasi, bersamaan dengan penutupan proyek ODA Smart Factory. Acara dihadiri Duta Besar Korea Selatan untuk Indonesia dan Chairman INNOBIZ Association, serta ditandai penandatanganan MoU AVITEK–INNOBIZ. | On 3 November 2026, AVITEK KUKM was launched with Indonesia's Minister of Cooperatives, Ferry Juliantono, in the 2nd Floor Auditorium of the Ministry of Cooperatives, at the closing of the Smart Factory ODA project. The South Korean Ambassador to Indonesia and the Chairman of the INNOBIZ Association attended, and AVITEK and INNOBIZ signed an MoU. | Terverifikasi |
| `launchRecap.agendaToggle` | Lihat susunan acara peluncuran | See the launch programme | UI |
| `launchRecap.photosPending` | Dokumentasi foto menyusul. | Photos will follow. | UI |

## I. Navigasi tambahan

Item menu baru.

| Kunci | Bahasa Indonesia | English | Status |
|---|---|---|---|
| `nav.programs` | Program | Programs | UI |
| `nav.programsSub` | Yang sudah dan akan dikerjakan | What we've done and what's next | UI |
| `nav.training` | Pelatihan | Training | UI |
| `nav.trainingSub` | Smart factory untuk 4 level peserta | Smart factory for 4 participant levels | UI |
| `nav.advisors` | Penasihat | Advisors | UI |

---

## J. Koreksi konten yang SUDAH tayang

Teks di bawah ada di situs live (diperiksa 13 Des 2026) dan perlu diubah. Kuncinya mungkin berbeda di repo Anda; prompt P-02 meminta Claude Code mencarinya.

| Lokasi di situs | Sekarang | Seharusnya | Alasan |
|---|---|---|---|
| `/id/tentang/pendiri` dan beranda | "+15 Pendiri lainnya" (4 profil + 15 = 19) | "+11 pendiri lainnya" (total **15 pendiri**) | [P1]: anggota awal **15 founders**. ⚠️ Konfirmasi bahwa 4 profil yang tampil termasuk dalam 15. |
| Beranda, bagian Agenda | "Acara terdekat" dan "Agenda bersifat sementara dan dapat berubah" | Rekap peluncuran (bagian H) | Acara sudah berlangsung 3 Nov 2026 |
| Beranda, Program strategis (4 bidang kerja) | Rumusan Usulan v0.4 | 4 Fungsi resmi (bagian B) | Sudah ada rumusan resmi di [P1] |
| Beranda, Lima langkah awal | Rumusan Usulan v0.4 | 3 program terlaksana + sorotan rencana (bagian F) | Sudah ada daftar resmi di [P1] |
| Linimasa, Nov 2026 | "…asosiasi resmi mengambil alih keberlanjutannya" | "…AVITEK KUKM dibentuk untuk melanjutkan hasilnya" | Akta notaris belum selesai; hindari kata "resmi" untuk status badan hukum |
| `/id/tentang` | Tidak ada tujuan atau fungsi | Tambah bagian A, B, C, dan D | Informasi baru dari [P1] |

## K. Data yang masih diminta ke pengurus

- [ ] Nama, gelar, dan foto **4 Penasihat Kehormatan Internasional**, beserta izin tampil
- [ ] Daftar lengkap **15 pendiri** (nama, gelar, afiliasi, foto) dan izin tampil
- [ ] Konfirmasi: apakah "Kementerian Koperasi" dan "Kementerian UMKM" sebagai pendiri berarti **perwakilan pejabat secara pribadi** atau kelembagaan? Penulisan di web harus tepat.
- [ ] Daftar 10 koperasi dan 20 UKM penerima manfaat yang **boleh** ditampilkan
- [ ] Nomor dan tanggal akta notaris setelah selesai, serta SK Kemenkumham
- [ ] Foto dokumentasi peluncuran 3 Nov 2026 (dengan izin)
- [ ] Jadwal kelas SFTC dan kontak pendaftaran pelatihan
- [ ] Konfirmasi rumusan web (label **Rumusan web**)

## Sumber
- **[P1]** Penjelasan Singkat AVITEK KUKM (dokumen internal pengurus, 3 halaman).
- Populasi sapi Korea Selatan, peringkat ±60 dunia: https://geofactbook.com/countries/south-korea/global-cattle-population
- Korea Selatan sebagai pengimpor daging sapi: https://www.angus.org/angus-media/angus-beef-bulletin/abb-extra/2025/05/mkt_global-beef-trade-economics
- Inno-Biz dan penjaminan preferensial KIBO: https://www.asiae.co.kr/en/article/2021040908444185483
- PIDI 4.0 (Pusat Industri Digital Indonesia 4.0), Kemenperin: https://katadata.co.id/amp/berita/industri/61a89d9ae3ca9/kemenperin-luncurkan-pusat-industri-digital-ada-lima-layanannya
