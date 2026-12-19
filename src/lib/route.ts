/**
 * The site has two pages: the homepage (/) and /fabric. Nav, footer and
 * quote links are written as in-page hashes; on any other page they must
 * point back to the homepage instead.
 */
export const isHomePage = () => {
  const path = window.location.pathname;
  return path === '/' || path === '/index.html';
};

/** "#contact" on the homepage, "/#contact" elsewhere ("#top" becomes "/"). */
export function homeLink(hash: `#${string}`): string {
  if (isHomePage()) return hash;
  return hash === '#top' ? '/' : `/${hash}`;
}
