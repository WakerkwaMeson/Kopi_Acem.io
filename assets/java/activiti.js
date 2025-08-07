  document.addEventListener('DOMContentLoaded', function() {
            const filterTags = document.querySelectorAll('.filter-tag');
            const activityCards = document.querySelectorAll('.activity-card');
            const modalOverlay = document.getElementById('modalOverlay');
            const closeModal = document.getElementById('closeModal');
            const detailButtons = document.querySelectorAll('.detail-button');

            // Data detail aktivitas
            const activityDetails = {
                'book-club': {
                    icon: '📚',
                    title: 'Book Club',
                    description: 'Kami Sediakan buku untuk membaca bisa ambil dan membaca sambil nikmati kopi, buku andalah jendelah dunia dan masah depan ',
                    // schedule: 'Setiap Jumat, pukul 19:00 - 21:00',
                    location: 'Caffe kopi acem',
                    price: 'Gratis sudah di sediakan oleh Kopi Acem By BJK',
                    facilities: [
                        'Buku Sejara perjuangan KNPB',
                        'Buku Jurnalis',
                        'Buku sejara danau sentani & DLL',
                        // 'Notebook dan pulpen',
                        // 'Akses ke perpustakaan'
                    ]
                },
                'live-music': {
                    icon: '🎵',
                    title: 'Live Music',
                    description: 'Nikmati pertunjukan musik akustik dari musisi lokal dan nasional. Setiap malam memiliki tema berbeda mulai dari folk, pop, hingga indie dengan suasana yang intim dan cozy.',
                    // schedule: 'Jumat dan Sabtu, pukul 20:00 - 23:00',
                    location: 'Caffe kopi acem',
                    price: 'Gratis sudah di sediakan oleh Kopi Acem By BJK',
                    facilities: [
                        'Gitar',
                        'sound & Music',
                        // 'Menu makanan dan minuman lengkap',
                        // 'Layanan valet parking',
                        // 'Photo booth'
                    ]
                },
                'game-night': {
                    icon: '🎲',
                    // title: 'Game Night',
                    description: 'Seru-seruan bersama teman dan keluarga dengan berbagai board game dari seluruh dunia. Dari strategi hingga party game, ada untuk semua usia dan tingkat kesulitan.',
                    // schedule: 'Setiap Jumat, pukul 18:00 - 23:00',
                    location: 'Caffe kopi acem...',
                    price: 'Gratis sudah di sediakan oleh Kopi Acem By BJK',
                    facilities: [
                        'papan Catur',
                        // 'Panduan permainan',
                        // 'Game master siap membantu',
                        // 'Snack dan minuman',
                        'Area lounge untuk istirahat'
                    ]
                },
                'poetry-reading': {
                    icon: '📝',
                    title: 'Poetry Reading',
                    description: 'Ekspresikan diri melalui puisi atau nikmati karya para penyair. Setiap bulan memiliki tema berbeda yang menantang para peserta untuk berkreasi.',
                    schedule: 'Setiap Sabtu kedua, pukul 19:30 - 21:30',
                    location: 'The Poetry Corner',
                    price: 'Rp 15.000 (termasuk minuman)',
                    facilities: [
                        'Mic dan sound system',
                        'Lampu sorot profesional',
                        'Coffee corner',
                        'Open mic untuk semua',
                        'Recording session (opsional)'
                    ]
                },
                'jazz-night': {
                    icon: '🎺',
                    title: 'Jazz Night',
                    description: 'Hadirkan malam Anda dengan alunan jazz yang memukau. featuring band jazz lokal dengan repertoar mulai dari classic jazz hingga modern fusion.',
                    schedule: 'Setiap Sabtu pertama, pukul 20:00 - 00:00',
                    location: 'Jazz Lounge',
                    price: 'Rp 75.000 (termasuk satu minuman)',
                    facilities: [
                        'Live band performance',
                        'Dance floor',
                        'Bar lengkap',
                        'VIP area available',
                        'Dinner package option'
                    ]
                },
                'workshop-kopi': {
                    icon: '☕',
                    title: 'Workshop Kopi',
                    description: 'Pelajari seni membuat kopi dari dasar hingga mahir. Workshop dipandu oleh barista bersertifikat dengan pengalaman internasional.',
                    schedule: 'Sabtu dan Minggu, pukul 10:00 - 13:00',
                    location: 'Coffee Lab',
                    price: 'Rp 150.000/orang (termasuk materi dan sertifikat)',
                    facilities: [
                        'Perlatan kopi profesional',
                        'Biji kopi premium',
                        'Sertifikat completion',
                        'Take home goodie bag',
                        'Coffee tasting session'
                    ]
                }
            };

            // Fungsi filter aktivitas
            function filterActivities(category) {
                activityCards.forEach(card => {
                    if (category === 'semua' || card.dataset.category === category) {
                        card.classList.remove('hidden');
                        // Animasi fade in
                        card.style.animation = 'none';
                        setTimeout(() => {
                            card.style.animation = 'fadeIn 0.6s ease forwards';
                        }, 10);
                    } else {
                        card.classList.add('hidden');
                    }
                });
            }

            // Event listener untuk filter tags
            filterTags.forEach(tag => {
                tag.addEventListener('click', function() {
                    // Update active tag
                    filterTags.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter activities
                    const filter = this.dataset.filter;
                    filterActivities(filter);
                });
            });

            // Event listener untuk tombol detail
            detailButtons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const card = this.closest('.activity-card');
                    const activityId = card.dataset.activity;
                    const details = activityDetails[activityId];
                    
                    if (details) {
                        // Isi modal dengan data
                        document.getElementById('modalIcon').textContent = details.icon;
                        document.getElementById('modalTitle').textContent = details.title;
                        document.getElementById('modalDescription').textContent = details.description;
                        document.getElementById('modalSchedule').textContent = details.schedule;
                        document.getElementById('modalLocation').textContent = details.location;
                        document.getElementById('modalPrice').textContent = details.price;
                        
                        // Isi fasilitas
                        const facilitiesList = document.getElementById('modalFacilities');
                        facilitiesList.innerHTML = '';
                        details.facilities.forEach(facility => {
                            const li = document.createElement('li');
                            li.textContent = facility;
                            facilitiesList.appendChild(li);
                        });
                        
                        // Tampilkan modal
                        modalOverlay.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                });
            });

            // Tutup modal
            function closeModalFunction() {
                modalOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }

            closeModal.addEventListener('click', closeModalFunction);
            
            modalOverlay.addEventListener('click', function(e) {
                if (e.target === modalOverlay) {
                    closeModalFunction();
                }
            });

            // Event listener untuk activity cards (selain tombol)
            activityCards.forEach(card => {
                card.addEventListener('click', function(e) {
                    if (!e.target.classList.contains('detail-button')) {
                        const category = this.dataset.category;
                        const title = this.querySelector('.activity-title').textContent;
                        console.log(`Navigasi ke halaman ${category}: ${title}`);
                    }
                });
            });

            // Animasi saat halaman dimuat
            activityCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
            });

            // Keyboard navigation
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                    closeModalFunction();
                }
            });
        });