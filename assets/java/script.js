        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const nav = document.getElementById('nav');
        
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });

        // Menu items data
        // const menuItems = [
        //     {
        //         name: "Kopi Hitam",
        //         description: "KOPI PREMINUM PAPUA",
        //         description: "Kopi pilihan dari dataran tinggi dengan cita rasa yang khas",
        //         price: "Rp 20.K",
        //         image: ""
        //     },
        //     {
        //         name: "Kopi + Susu (Gelas-Kecil)",
        //         description: "Kombinasi espresso dan susu dengan foam yang lembut",
        //         price: "Rp 25.K",
        //         image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3"
        //     },
        //     {
        //         name: "Kopi Susu (Gelas-Besar)",
        //         description: "Klasik dan selalu menjadi favorit",
        //         price: "Rp 30.K",
        //         image: "https://images.unsplash.com/photo-1520920721528-6f4c554b3b76?ixlib=rb-4.0.3"
        //     },
        //     {
        //         name: "Kopi Hitam",
        //         description: "Kopi tradisional dengan cita rasa khas Indonesia",
        //         price: "Rp 5.K",
        //         image: "../assets/imgs/kopi-hitam"
        //     },
        //     {
        //         name: "kopi hitam (gelas besar)",
        //         description: "Espresso dengan susu panas dan lapisan foam tipis",
        //         price: "Rp 10.k",
        //         image: "https://images.unsplash.com/photo-1514361892650-4ca3c2c3e1c5?ixlib=rb-4.0.3"
        //     },
        //     {
        //         name: "Mocha",
        //         description: "Kombinasi kopi, cokelat, dan susu yang lembut",
        //         price: "Rp 35.000",
        //         image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2087?ixlib=rb-4.0.3"
        //     }
        // ];

        // Populate menu items
        const menuGrid = document.querySelector('.menu-grid');
        
        menuItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="price">${item.price}</div>
                </div>
            `;
            menuGrid.appendChild(menuItem);
        });

        // Testimonial Slider
        const testimonialTrack = document.querySelector('.testimonial-track');
        const testimonialSlides = document.querySelectorAll('.testimonial-slide');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const sliderDots = document.querySelectorAll('.slider-dot');
        
        let currentIndex = 0;
        const slideCount = testimonialSlides.length;
        const slideWidth = 100; // in percentage
        
        // Function to move slider
        function moveSlider(index) {
            testimonialTrack.style.transform = `translateX(-${index * slideWidth}%)`;
            
            // Update dots
            sliderDots.forEach(dot => dot.classList.remove('active'));
            sliderDots[index].classList.add('active');
            
            currentIndex = index;
        }
        
        // Auto slide every 5 seconds
        let slideInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % slideCount;
            moveSlider(currentIndex);
        }, 5000);
        
        // Next button
        nextBtn.addEventListener('click', () => {
            clearInterval(slideInterval); // Stop auto slide when user interacts
            currentIndex = (currentIndex + 1) % slideCount;
            moveSlider(currentIndex);
            
            // Restart auto slide
            slideInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % slideCount;
                moveSlider(currentIndex);
            }, 5000);
        });
        
        // Previous button
        prevBtn.addEventListener('click', () => {
            clearInterval(slideInterval); // Stop auto slide when user interacts
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            moveSlider(currentIndex);
            
            // Restart auto slide
            slideInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % slideCount;
                moveSlider(currentIndex);
            }, 5000);
        });
        
        // Dot navigation
        sliderDots.forEach(dot => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval); // Stop auto slide when user interacts
                const index = parseInt(dot.getAttribute('data-index'));
                moveSlider(index);
                
                // Restart auto slide
                slideInterval = setInterval(() => {
                    currentIndex = (currentIndex + 1) % slideCount;
                    moveSlider(currentIndex);
                }, 5000);
            });
        });

        // Activities Navigation
        const activityNavItems = document.querySelectorAll('.activity-nav-item');
        const activityItems = document.querySelectorAll('.activity-item');
        
        activityNavItems.forEach(item => {
            item.addEventListener('click', () => {
                // Remove active class from all items
                activityNavItems.forEach(navItem => navItem.classList.remove('active'));
                
                // Add active class to clicked item
                item.classList.add('active');
                
                const category = item.getAttribute('data-activity');
                
                // Filter activities
                activityItems.forEach(activity => {
                    if (category === 'all' || activity.getAttribute('data-category') === category) {
                        activity.style.display = 'block';
                    } else {
                        activity.style.display = 'none';
                    }
                });
            });
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                nav.classList.remove('active');
            });
        });

        // Form submission
        const contactForm = document.querySelector('.contact-form');
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if(name && email && message) {
                alert('Terima kasih atas pesan Anda! Kami akan segera merespons.');
                contactForm.reset();
            } else {
                alert('Mohon lengkapi semua field.');
            }
        });