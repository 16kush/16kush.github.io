// Journey: the chapters are in the page; this only moves the strip.
document.addEventListener("DOMContentLoaded", function () {
	const strip = document.getElementById("journeyStrip");

	// Open on the current chapter; buttons and arrow keys move one card at a time.
	const cards = [...strip.children];
	const now = strip.querySelector(".journey__card--now");
	strip.scrollLeft = now ? now.offsetLeft - strip.offsetLeft : strip.scrollWidth;
	const step = (dir) => {
		const left = strip.scrollLeft;
		const target = dir > 0
			? cards.find((c) => c.offsetLeft - strip.offsetLeft > left + 5)
			: [...cards].reverse().find((c) => c.offsetLeft - strip.offsetLeft < left - 5);
		if (target) strip.scrollTo({ left: target.offsetLeft - strip.offsetLeft, behavior: "smooth" });
	};
	document.getElementById("journeyPrev").addEventListener("click", () => step(-1));
	document.getElementById("journeyNext").addEventListener("click", () => step(1));
	strip.addEventListener("keydown", (e) => {
		if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
		if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
	});
});
