// A semantic-release plugin that writes the next version into package.json.
//
// It replaces @semantic-release/npm, whose only job here was that bump (the
// package is never published). That plugin runs `npm version`, which npm
// refuses in a repository whose `devEngines.packageManager` is pnpm, and it
// brings a whole bundled copy of npm with it.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * @param {unknown} _config
 * @param {{ cwd: string, nextRelease: { version: string }, logger: { log: (message: string, ...args: unknown[]) => void } }} context
 */
export async function prepare(_config, { cwd, nextRelease, logger }) {
	const file = join(cwd, 'package.json');
	const manifest = JSON.parse(await readFile(file, 'utf8'));
	manifest.version = nextRelease.version;
	await writeFile(file, `${JSON.stringify(manifest, null, '\t')}\n`);
	logger.log('Wrote version %s to %s', nextRelease.version, file);
}
