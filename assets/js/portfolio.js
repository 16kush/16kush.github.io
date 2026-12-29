document.addEventListener("DOMContentLoaded", function () {

	const portfolioData = [
		{
			title: "idemcheck",
			description: "A Java 21 test library that proves a payment API books exactly once. It fires duplicate requests at the same time, crashes the service before or after the database commit, the Kafka ack or the HTTP response, then counts side effects. Catches 5 real idempotency bugs against Postgres and Kafka in Testcontainers, with seeded, replayable failures.",
			link: "https://github.com/16kush/idemcheck",
			imageSrc: "./assets/img/Idemcheck.png",
		},
		{
			title: "recon-core",
			description: "Streaming two-stream reconciliation in pure Java 21: bounded event-time windows, exact, tolerance and 1:N split matching, and a per-currency conservation invariant, so arrival order can never change the result. Streams 1M entries in a 256 MB heap at ~1.5M entries/s (JMH), with Postgres checkpoints and OpenTelemetry metrics.",
			link: "https://github.com/16kush/recon-core",
			imageSrc: "./assets/img/ReconCore.png",
		},
		{
			title: "iso20022-kit",
			description: "Validates and semantically diffs ISO 20022 payment messages (pacs.008, pacs.009, pain.001): an XXE-hardened parser, 15 public invariant rules, PII redaction, AssertJ assertions and a CLI with SARIF output for CI. No Docker needed; 72 tests.",
			link: "https://github.com/16kush/iso20022-kit",
			imageSrc: "./assets/img/Iso20022Kit.png",
		},
		{
			title: "dlq-gate",
			description: "A pre-flight safety gate for Kafka dead-letter replays, as a Java 21 CLI and library. A read-only plan checks payloads against the target JSON Schema and breaks retry loops from Spring Kafka's DLT headers; the replay is locked to the reviewed plan's hash, rate-capped, stopped if a canary batch bounces back, and tracked in a Postgres ledger. Tested end to end on KRaft Kafka and Postgres in Testcontainers.",
			link: "https://github.com/16kush/dlq-gate",
			imageSrc: "./assets/img/DlqGate.png",
		},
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
