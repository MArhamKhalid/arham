/**
 * Pathname in the form the nav links use.
 *
 * When Vercel regenerates the static home page, usePathname() returns "/index"
 * during that render. The browser then hydrates with "/", and React does not
 * repair class names that differ from the server HTML, so Home stayed inactive
 * on every direct visit. Mapping both to "/" keeps server and browser in step.
 */
export function normalizePath(pathname: string | null | undefined) {
  const path = (pathname ?? "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return path === "" || path === "/index" ? "/" : path;
}

export const isActivePath = (pathname: string | null | undefined, href: string) =>
  normalizePath(pathname) === normalizePath(href);
