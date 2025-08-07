 document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.testimonial-card');
            const indicators = document.querySelectorAll('.indicator');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            
            let currentIndex = 0;
            let interval;
            
            function showSlide(index) {
                // Reset semua card
                cards.forEach(card => {
                    card.classList.remove('active', 'prev');
                });
                
                // Reset semua indikator
                indicators.forEach(indicator => {
                    indicator.classList.remove('active');
                });
                
                // Atur card aktif
                cards[index].classList.add('active');
                
                // Atur indikator aktif
                indicators[index].classList.add('active');
                
                // Atur card sebelumnya
                if (index === 0) {
                    cards[cards.length - 1].classList.add('prev');
                } else {
                    cards[index - 1].classList.add('prev');
                }
                
                currentIndex = index;
            }
            
            function nextSlide() {
                const newIndex = (currentIndex + 1) % cards.length;
                showSlide(newIndex);
            }
            
            function prevSlide() {
                const newIndex = (currentIndex - 1 + cards.length) % cards.length;
                showSlide(newIndex);
            }
            
            function startAutoSlide() {
                interval = setInterval(nextSlide, 10000); // 10 detik
            }
            
            function stopAutoSlide() {
                clearInterval(interval);
            }
            
            // Event listeners
            nextBtn.addEventListener('click', () => {
                stopAutoSlide();
                nextSlide();
                startAutoSlide();
            });
            
            prevBtn.addEventListener('click', () => {
                stopAutoSlide();
                prevSlide();
                startAutoSlide();
            });
            
            indicators.forEach(indicator => {
                indicator.addEventListener('click', () => {
                    stopAutoSlide();
                    const index = parseInt(indicator.getAttribute('data-index'));
                    showSlide(index);
                    startAutoSlide();
                });
            });
            
            // Mulai auto-slide
            startAutoSlide();
            
            // Pause saat hover
            const slider = document.querySelector('.testimonial-slider');
            slider.addEventListener('mouseenter', stopAutoSlide);
            slider.addEventListener('mouseleave', startAutoSlide);
        });