export const PUBLIC_ROUTES = ["/welcome", "/login", "/register"];

export const GUEST_ONLY_ROUTES = ["/login", "/register"];

export const HOME_AFTER_LOGIN = "/";

const matchesRoute = (routes: string[], pathname: string | null | undefined) =>
  !!pathname &&
  routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));

export const isPublicRoute = (pathname: string | null | undefined) =>
  matchesRoute(PUBLIC_ROUTES, pathname);

export const isGuestOnlyRoute = (pathname: string | null | undefined) =>
  matchesRoute(GUEST_ONLY_ROUTES, pathname);
