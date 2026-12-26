const { execFileSync } = require("node:child_process");
const { readFileSync, writeFileSync } = require("node:fs");


function nextVersion(previous, now) {
	const date = now.toISOString().slice(0, 10).replaceAll("-", ".");
	if (!previous) return date;
	const [day, sequence = "1"] = previous.split("-");
	if (day > date) throw new Error("Release date would move backwards");
	return day === date ? `${day}-${Number(sequence) + 1}` : date;
}

async function prepare(previous, now) {
	const { parseConventionalCommits } = require("release-please/build/src/commit");
	const { DefaultChangelogNotes } = require("release-please/build/src/changelog-notes/default");
	const version = nextVersion(previous, now);
	const [owner, repository] = process.env.GITHUB_REPOSITORY.split("/");
	const range = previous ? `v${previous}..HEAD` : "HEAD";
	const log = execFileSync("git", [
		"log", "--first-parent", "--format=%H%x00%B%x00", range,
	], { encoding: "utf8" }).trim().split("\0");
	const commits = [];
	for (let index = 0; index + 1 < log.length; index += 2) {
		const sha = log[index].trim();
		let message = log[index + 1].trim();
		message = message.replace(/^Merge pull request #(\d+) from [^\n]+\n+([^\n]+)/, "$2 (#$1)");
		if (!/^[a-z]+(\([^)]+\))?!?: /i.test(message)) message = "chore: " + message;
		commits.push({ sha, message, files: [] });
	}
	if (!commits.length) return;
	const sections = {
		feat: "Features", fix: "Fixes", perf: "Performance", docs: "Documentation",
		build: "Build", ci: "Automation", chore: "Maintenance", refactor: "Refactoring",
		test: "Tests", revert: "Reverts", style: "Style",
	};
	const notes = await new DefaultChangelogNotes().buildNotes(parseConventionalCommits(commits), {
		owner, repository, version, targetBranch: "main", currentTag: "v" + version,
		previousTag: previous ? "v" + previous : undefined,
		changelogSections: Object.entries(sections).map(([type, section]) => ({ type, section })),
	});
	const history = previous ? readFileSync("CHANGELOG.md", "utf8").replace(/^# Changelog\s*/, "") : "";
	writeFileSync("CHANGELOG.md", "# Changelog\n\n" + notes.trim() + "\n" + (history ? "\n" + history : ""));
	writeFileSync("TEMPLATE_VERSION", version + "\n");
}

module.exports = { nextVersion, prepare };
if (require.main === module) prepare(process.argv[2], new Date());
