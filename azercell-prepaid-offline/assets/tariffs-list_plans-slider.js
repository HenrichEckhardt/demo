document.addEventListener("DOMContentLoaded", function () {
	(function () {
		const sliderHolder = document.querySelector('[data-id="plans-slider"]');
		if (!sliderHolder) {
			return;
		}

		const sliderConfig = {
			slidesPerView: "auto",
			pagination: {
				el: ".swiper-pagination",
			},
		};

		new Swiper(sliderHolder, sliderConfig);
	})();
});
