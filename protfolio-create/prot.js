      
        const menuToggle = document.getElementById('menuToggle');
        const navList = document.getElementById('navList');
        const closeBtn = document.getElementById('closeBtn');

        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
        });

        closeBtn.addEventListener('click', () => {
            navList.classList.remove('active');
        });

        
        document.querySelectorAll('.nav-item a').forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
            });
        });

       
        const certificateSwiper = new Swiper('.certificate-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            autoplay: {
                delay: 3000,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                }
            }
        });

        const projectSwiper = new Swiper('.project-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });


        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBars = entry.target.querySelectorAll('.skill-progress');
                    skillBars.forEach(bar => {
                        bar.style.width = bar.dataset.percent;
                    });
                }
            });
        }, observerOptions);

        observer.observe(document.querySelector('.skills-list'));
  