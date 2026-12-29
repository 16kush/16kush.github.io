// Skills as grouped chips: what I use, without self-rated percentages.
// The first group is highlighted: it is what I work on most today.
const skillsData = [
	{
		title: "Agentic AI & context engineering",
		icon: "uil-robot",
		lead: true,
		skills: [
			"Multi-agent workflows",
			"Claude Code",
			"Gemini CLI",
			"Tiered subagents & depth-1 delegation",
			"Progressive-disclosure skills",
			"Unified permission policy & hooks",
			"Browser QA from flow files",
			"AppArmor sandboxing",
			"LLM trigger & contract evals",
			"3-level secret/PII redaction",
			"Context-budget & auto-commit lifecycle",
			"Cross-model verification",
			"Lessons log → rules",
			"Session observability",
		],
	},
	{
		title: "Java & payments engineering",
		icon: "uil-exchange",
		skills: [
			"Java 21",
			"Spring Boot",
			"Kafka",
			"PostgreSQL & Flyway",
			"JUnit 5, AssertJ & Testcontainers",
			"Idempotency & transactional outbox",
			"Fault injection & seeded replay",
			"Streaming reconciliation",
			"Kafka DLQ replay safety",
			"ISO 20022 (pacs, pain)",
			"JMH benchmarking",
			"OpenTelemetry & Micrometer",
		],
	},
	{
		title: "Backend & databases",
		icon: "uil-server",
		skills: [
			"Python",
			"Odoo ORM",
			"PostgreSQL & query tuning",
			"MongoDB",
			"Redis",
			"SQL reporting",
			"FastAPI",
			"Pydantic",
			"Payment APIs (IMPS/NEFT/RTGS)",
			"REST & SOAP APIs",
		],
	},
	{
		title: "Frontend",
		icon: "uil-browser",
		skills: ["JavaScript", "OWL", "React", "HTML & CSS"],
	},
	{
		title: "Cloud, testing & tooling",
		icon: "uil-check-circle",
		skills: [
			"Pytest",
			"Playwright",
			"GitHub Actions",
			"Docker",
			"AWS (EC2, Lambda)",
			"Kubernetes",
			"Jenkins",
			"Power BI",
			"ast-grep",
			"Git",
			"Linux",
		],
	},
	{
		title: "Data, optimization & ML",
		icon: "uil-brain",
		skills: [
			"NumPy",
			"Pandas",
			"PyTorch",
			"TensorFlow",
			"scikit-learn",
			"XGBoost",
			"OpenCV",
			"NLP",
			"Linear programming",
			"Apache Spark",
		],
	},
];

function generateSkillsSections() {
	const skillsContainer = document.getElementById("skillsContainer");
	skillsContainer.innerHTML = skillsData
		.map(
			(group) => `
            <div class="skills__group${group.lead ? " skills__group--lead" : ""}">
                <div class="skills__header">
                    <i class="uil ${group.icon} skills__icon"></i>
                    <h3 class="skills__title">${group.title}</h3>
                </div>
                <ul class="skills__chips">
                    ${group.skills.map((skill) => `<li class="skills__chip">${skill}</li>`).join("")}
                </ul>
            </div>`
		)
		.join("");
}

generateSkillsSections();
