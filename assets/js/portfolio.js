document.addEventListener("DOMContentLoaded", function () {
	// The slides are in the page; this only starts the slider.
	new Swiper(".portfolio__container", {
		cssMode: true,
		loop: true,
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
		pagination: {
			el: ".swiper-pagination",
			clickable: true,
		},
	});
});
