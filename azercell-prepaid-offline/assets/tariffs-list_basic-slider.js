document.addEventListener("DOMContentLoaded", function () {
	(function () {
		const sliderHolder = document.querySelector('[data-id="basic-slider"]');
		const sliderConfig = {
			slidesPerView: "auto",
			pagination: {
				el: ".swiper-pagination",
			},
		};

		new Swiper(sliderHolder, sliderConfig);
	})();
});