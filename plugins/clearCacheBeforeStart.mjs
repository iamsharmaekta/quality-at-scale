import fs from 'node:fs';
import path from 'node:path';

const CACHE_DIRS = ['.docusaurus', path.join('node_modules', '.cache')];

function clearBuildCaches(siteDir) {
  for (const dir of CACHE_DIRS) {
    const target = path.join(siteDir, dir);
    if (fs.existsSync(target)) {
      fs.rmSync(target, {recursive: true, force: true});
      console.log(`[clear-cache] Removed ${dir}`);
    }
  }
}

/** @returns {import('@docusaurus/types').Plugin} */
export default function clearCacheBeforeStartPlugin() {
  return {
    name: 'clear-cache-before-start',
    extendCli(cli) {
      const startCommand = cli.commands.find(
        (command) => command.name() === 'start',
      );
      startCommand?.hook('preAction', () => {
        console.log('[clear-cache] Clearing Docusaurus and webpack caches before start...');
        clearBuildCaches(process.cwd());
      });
    },
  };
}
