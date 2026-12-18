document.addEventListener("DOMContentLoaded", function () {

	const portfolioData = [
		{
			title: "Agentic Workbench",
			description: "Multi-agent bug hunting, blind-review council with citation verification, unified permission compiler across 3 CLIs, AppArmor sandboxing, context-budget hooks, and ast-grep rules.",
			link: "https://github.com/16kush/agentic-workbench",
			imageSrc: "./assets/img/AgenticWorkbench.png",
		},
		{
			title: "Agent Session Manager",
			description: "Local console to search, observe and manage Claude, Gemini and agy sessions, Git/worktrees, ports, and token usage. FastAPI, 70+ tests, Playwright-tested.",
			link: "https://github.com/16kush/agent-session-manager",
			imageSrc: "./assets/img/AgentSessionManager.png",
		},
		{
			title: "Odoo Skills",
			description: "Six open agent skills for Odoo developers: bug analysis against git history, dead-code scanners, senior design review, Owl 3 migration specs, and a services-apps expert.",
			link: "https://github.com/kush-odoo/odoo-skills",
			imageSrc: "./assets/img/OdooSkills.png",
		},
		{
			title: "Odoo Test Guideline",
			description: "When to add, extend or skip an Odoo test and at which level. Built from ~63,000 tests and tours; 21/21 checks on real cases with the skills vs 16/21 without.",
			link: "https://github.com/kush-odoo/odoo-test-guideline",
			imageSrc: "./assets/img/OdooTestGuideline.png",
		},
		{
			title: "Nindra: App",
			description: "Driver Drowsiness detection using CV and DeepLearning.",
			link: "https://github.com/16kush/Driver-Drowsiness-Detection/",
			imageSrc: "./assets/img/Driver-Drowsiness-Detection_Template.png",
		},
		{
			title: "Avinya",
			description: "An innovative peer-to-peer (P2P) learning platform.",
			link: "https://github.com/16kush/Avinya",
			imageSrc: "./assets/img/Avinya.png",
		},
		{
			title: "Chittis: Brain Tumor Detection System",
			description: "A Resnet BAsed ML model for processing X-ray Images.",
			link: "https://github.com/16kush/Chittis-Brain-Tumor-Detection",
			imageSrc: "./assets/img/Chittis.png",
		},
		{
			title: "Aushadhi Buddy : Medical Chat Bot",
			description:"ML based chat interface for diseases analysis",
			link: "https://github.com/16kush/Aushadhi-Buddy",
			imageSrc: "./assets/img/Aushadhi.png",
		},
	];

	const portfolioContainer = document.querySelector(
		".portfolio__container .swiper-wrapper"
	);

	function updateContent(container, data) {
		const content = data
			.map(
				(item) => `
          <div class="portfolio__content grid swiper-slide">
            <img src="${item.imageSrc}" alt="${item.title} vector art" class="portfolio__img">
            <div class="portfolio__data">
              <h3 class="portfolio__title">${item.title}</h3>
              <p class="portfolio__description">${item.description}</p>
              <a href="${item.link}" class="button button--flex button--small portfolio__button">
                View
                <i class="uil uil-arrow-right button__icon"></i>
              </a>
            </div>
          </div>
        `
			)
			.join("");

		container.innerHTML = content;
		// Initialize Swiper slider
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
	}

	updateContent(portfolioContainer, portfolioData);
});
