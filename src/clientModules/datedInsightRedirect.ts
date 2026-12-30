import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const DATED_INSIGHT_PATH = /^\/insights\/\d{4}\/\d{2}\/\d{2}\/([^/]+)\/?$/;

function redirectDatedInsightUrl(pathname: string, search: string, hash: string): void {
  const match = pathname.match(DATED_INSIGHT_PATH);
  if (!match) {
    return;
  }

  window.location.replace(`/insights/${match[1]}${search}${hash}`);
}

const clientModule = {
  onRouteDidUpdate({location}: {location: {pathname: string; search: string; hash: string}}) {
    if (!ExecutionEnvironment.canUseDOM) {
      return;
    }

    redirectDatedInsightUrl(location.pathname, location.search, location.hash);
  },
};

export default clientModule;
