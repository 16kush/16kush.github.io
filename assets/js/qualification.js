// Journey: one strip of chapters, oldest to newest, the current one highlighted.
document.addEventListener("DOMContentLoaded", function () {
	const chapters = [
		{
			year: "2020 – 2024",
			title: "B.E. in Information & Communication Technology",
			place: "Adani University, Ahmedabad",
			text: "CGPA 8.95. Algorithms, data structures, C/C++ and Java.",
			stack: ["C/C++", "Java", "Python"],
			links: [{ label: "University", href: "https://www.adaniuni.ac.in/" }],
		},
		{
			year: "2022",
			title: "Web and ML foundations",
			place: "Projects, internships & certificates",
			text: "Built Avinya, a peer-to-peer learning platform. Virtual internships with Cognizant (AI), Goldman Sachs and Accenture. Certificates in AI Engineering (IBM) and Machine Learning (Stanford & DeepLearning.AI).",
			stack: ["MERN", "Redis", "Stripe API", "scikit-learn"],
			links: [
				{ label: "Avinya", href: "https://github.com/16kush/Avinya" },
				{ label: "IBM AI Engineering", href: "https://www.coursera.org/verify/professional-cert/3B3WF3BY7APK" },
				{ label: "Machine Learning", href: "https://www.coursera.org/verify/specialization/TVGKS8SHVKT5" },
			],
		},
		{
			year: "2023",
			title: "Applied ML projects",
			place: "NLP and computer vision",
			text: "Aushadhi Buddy, a medical chatbot; driver drowsiness detection with OpenCV; brain tumour detection with a ResNet-based CNN.",
			stack: ["PyTorch", "TensorFlow", "OpenCV", "Flask"],
			links: [
				{ label: "Aushadhi Buddy", href: "https://github.com/16kush/Aushadhi-Buddy" },
				{ label: "Drowsiness Detection", href: "https://github.com/16kush/Driver-Drowsiness-Detection" },
				{ label: "Chittis", href: "https://github.com/16kush/Chittis-Brain-Tumor-Detection" },
			],
		},
		{
			year: "2024 – now",
			title: "Software Engineer, Odoo",
			place: "Gandhinagar, India",
			text: "Delivered for 15+ partners in 5+ countries: Odoo 14→17 migration (300+ users), PostgreSQL query tuning (up to 85% lower load), bank payment API integration (IMPS/NEFT/RTGS), 20+ OWL customisations, and linear-programming stock optimisation (70% storage cost cut). Now in the core services apps: Planning, Field Service, Helpdesk, Timesheets, Project.",
			stack: ["Python", "Odoo", "PostgreSQL", "OWL", "Payment APIs"],
			links: [{ label: "My Odoo PRs", href: "https://github.com/odoo/odoo/pulls?q=is%3Apr+author%3Akush-odoo" }],
		},
		{
			year: "2025 – now",
			title: "Agentic engineering",
			place: "AI-assisted development workbench",
			text: "Open-source Odoo agent skills with evals (21/21 checks on real cases, 16/21 without). Behind them: a hunt → verify → archive bug pipeline on 7 tiered subagents, browser QA from plain-language flow files, one permission policy and command guard for 3 CLIs, sandboxing, and a FastAPI session manager.",
			stack: ["Claude Code", "Multi-agent", "Guardrails", "Evals", "FastAPI"],
			links: [
				{ label: "odoo-skills", href: "https://github.com/kush-odoo/odoo-skills" },
				{ label: "odoo-test-guideline", href: "https://github.com/kush-odoo/odoo-test-guideline" },
				{ label: "agentic-workbench", href: "https://github.com/16kush/agentic-workbench" },
			],
			now: true,
		},
		{
			year: "2026",
			title: "Payments engineering in Java",
			place: "Open-source Java 21 libraries",
			text: "Tooling for the hard parts of moving money: a test library that proves an API books exactly once under duplicates and crashes (5 real bugs caught against Postgres and Kafka), a streaming reconciliation engine that holds 1M entries in a 256 MB heap, an ISO 20022 validator with 15 invariant rules and SARIF output, and a pre-flight gate that keeps Kafka dead-letter replays from re-breaking production.",
			stack: ["Java 21", "Spring Boot", "Kafka", "Testcontainers", "JMH"],
			links: [
				{ label: "idemcheck", href: "https://github.com/16kush/idemcheck" },
				{ label: "recon-core", href: "https://github.com/16kush/recon-core" },
				{ label: "iso20022-kit", href: "https://github.com/16kush/iso20022-kit" },
				{ label: "dlq-gate", href: "https://github.com/16kush/dlq-gate" },
			],
			now: true,
		},
	];

	const strip = document.getElementById("journeyStrip");
	strip.innerHTML = chapters
		.map(
			(c) => `
            <li class="journey__card${c.now ? " journey__card--now" : ""}">
                <span class="journey__year"><i class="uil uil-calendar-alt"></i> ${c.year}</span>
                <h3 class="journey__title">${c.title}</h3>
                <p class="journey__place">${c.place}</p>
                <p class="journey__text">${c.text}</p>
                <ul class="journey__stack">${c.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
                ${c.links.length ? `<p class="journey__links">${c.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</p>` : ""}
            </li>`
		)
		.join("");

	// Open on the current chapter; buttons and arrow keys move one card at a time.
	const cards = [...strip.children];
	strip.scrollLeft = strip.scrollWidth;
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
