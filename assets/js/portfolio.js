document.addEventListener("DOMContentLoaded", function () {

	const portfolioData = [
		{
			title: "Agentic Workbench",
			description: "The architecture behind my daily agent setup: a multi-agent bug-hunting pipeline, a blind-review council of models with citation checks, one permission policy compiled for 3 CLIs, AppArmor sandboxing, context-budget hooks and ast-grep rules.",
			link: "https://github.com/16kush/agentic-workbench",
			imageSrc: "./assets/img/AgenticWorkbench.png",
		},
		{
			title: "Agent Session Manager",
			description: "A local console to search, observe and manage Claude Code, Gemini CLI and agy sessions, Git worktrees, ports and token usage. Built with FastAPI, covered by 85+ pytest tests and JS Hoot checks.",
			link: "https://github.com/16kush/agent-session-manager",
			imageSrc: "./assets/img/AgentSessionManager.png",
		},
		{
			title: "Odoo Skills",
			description: "Open-source agent skills for Odoo developers: bug analysis against Git history, dead-code scanners, senior design review, OWL 3 migration specs and a services-apps expert.",
			link: "https://github.com/kush-odoo/odoo-skills",
			imageSrc: "./assets/img/OdooSkills.png",
		},
		{
			title: "Odoo Test Guideline",
			description: "Decides when to add, extend or skip an Odoo test, and at which level. Distilled from ~63,000 tests and tours; scores 21/21 on real cases, against 16/21 without it.",
			link: "https://github.com/kush-odoo/odoo-test-guideline",
			imageSrc: "./assets/img/OdooTestGuideline.png",
		},
		{
			title: "Nindra: Driver Drowsiness Detection",
			description: "Real-time drowsiness alerts from a webcam feed, using OpenCV and dlib facial landmarks.",
			link: "https://github.com/16kush/Driver-Drowsiness-Detection/",
			imageSrc: "./assets/img/Driver-Drowsiness-Detection_Template.jpg",
		},
		{
			title: "Avinya",
			description: "A peer-to-peer learning platform on the MERN stack, with Redis caching and Stripe payments.",
			link: "https://github.com/16kush/Avinya",
			imageSrc: "./assets/img/Avinya.png",
		},
		{
			title: "Chittis: Brain Tumour Detection",
			description: "A ResNet-based CNN that flags brain tumours in uploaded brain scans.",
			link: "https://github.com/16kush/Chittis-Brain-Tumor-Detection",
			imageSrc: "./assets/img/Chittis.jpg",
		},
		{
			title: "Aushadhi Buddy: Medical Chatbot",
			description: "An NLP chatbot that suggests likely conditions from the symptoms a user describes.",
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
            <img src="${item.imageSrc}" alt="Screenshot of ${item.title}" class="portfolio__img" width="1280" height="640" loading="lazy" decoding="async">
            <div class="portfolio__data">
              <h3 class="portfolio__title">${item.title}</h3>
              <p class="portfolio__description">${item.description}</p>
              <a href="${item.link}" class="button button--flex button--small portfolio__button" target="_blank" rel="noopener" aria-label="View ${item.title} on GitHub">
                View on GitHub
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
