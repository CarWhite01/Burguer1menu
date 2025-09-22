document.addEventListener('DOMContentLoaded', function () {
    // Inicializa el slider principal del encabezado (Header)
    var swiper1 = new Swiper('.mySwiper-1', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        // Habilitar la paginación y la navegación
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // Inicializa los sliders para cada pestaña de productos
    const tabInputs = document.querySelectorAll('.tabInput');

    tabInputs.forEach(input => {
        input.addEventListener('change', () => {
            if (input.checked) {
                const tabValue = input.value;
                const swiperId = `swiper${tabValue}`;
                const swiperContainer = document.getElementById(swiperId);

                if (swiperContainer) {
                    // Solo inicializa el slider si aún no lo ha sido
                    if (!swiperContainer.swiper) {
                        new Swiper(swiperContainer, {
                            slidesPerView: 1,
                            spaceBetween: 10,
                            // Opciones de Swiper para los sliders de productos
                            breakpoints: {
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                            },
                            navigation: {
                                nextEl: `.mySwiper-2 .swiper-button-next`,
                                prevEl: `.mySwiper-2 .swiper-button-prev`,
                            },
                        });
                    }
                }
            }
        });
    });

    // Inicializa el primer slider al cargar la página
    document.querySelector('#tab1').dispatchEvent(new Event('change'));
});