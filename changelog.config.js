/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export default {
	options: {
		// The conventionalcommits preset lets us choose which commit types are
		// listed, and it detects `type!:` breaking changes (angular does not).
		// Types are matched in order, so scoped `chore(...)` entries must come
		// before the plain `chore` entry. Release commits should be written as
		// `chore(release): …` so they stay out of the changelog. Hidden types
		// still get a section name: a breaking change is always shown, and
		// without one it would be listed under an empty heading.
		preset: {
			name: 'conventionalcommits',
			types: [
				{ type: 'feat', section: 'Features' },
				{ type: 'fix', section: 'Bug Fixes' },
				{ type: 'perf', section: 'Performance Improvements' },
				{ type: 'revert', section: 'Reverts' },
				{ type: 'chore', scope: 'release', hidden: true },
				{ type: 'chore', scope: 'deps', section: 'Dependencies' },
				{ type: 'chore', scope: 'deps-dev', section: 'Dependencies' },
				{ type: 'chore', section: 'Miscellaneous Chores' },
				{ type: 'docs', section: 'Documentation', hidden: true },
				{ type: 'style', section: 'Styles', hidden: true },
				{ type: 'refactor', section: 'Code Refactoring', hidden: true },
				{ type: 'test', section: 'Tests', hidden: true },
				{ type: 'build', section: 'Build System', hidden: true },
				{ type: 'ci', section: 'Continuous Integration', hidden: true },
			],
		},
	},
	// Release tags (v2.6.2+) point at merge commits. conventional-changelog runs
	// `git log --no-merges` by default, so it never sees those tags and drops the
	// releases. Include merge commits so tagged releases are detected; the preset
	// ignores the non-conventional "Merge pull request" subjects anyway.
	gitRawCommitsOpts: {
		merges: null,
	},
}
