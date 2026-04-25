const MAIN_HOST_ALIASES = ["www"];

const trimDots = (value = "") => String(value).trim().replace(/^\.+|\.+$/g, "");

const cleanHost = (value = "") =>
  trimDots(String(value).toLowerCase().split(":")[0]);

const getRuntimeHost = () => {
  if (typeof window === "undefined") return "";
  return cleanHost(window.location.hostname || "");
};

const isLocalRootHost = (host) =>
  host === "localhost" || host === "127.0.0.1" || host === "::1";

const getFallbackRootDomain = (host) => {
  if (!host) return "";
  if (host.endsWith(".localhost")) return "localhost";
  if (isLocalRootHost(host)) return host;
  const labels = host.split(".").filter(Boolean);
  if (labels.length >= 2) return labels.slice(-2).join(".");
  return host;
};

export const normalizeSubdomain = (value = "") =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "");

export const getHostInfo = () => {
  const hostname = getRuntimeHost();
  const isDevLocalSubdomain = hostname.endsWith(".localhost");
  const rootDomain = isDevLocalSubdomain
    ? "localhost"
    : getFallbackRootDomain(hostname);
  const isRootLocal = rootDomain === "localhost";
  const isMainDomain =
    hostname === rootDomain ||
    MAIN_HOST_ALIASES.some((alias) => hostname === `${alias}.${rootDomain}`) ||
    isLocalRootHost(hostname);

  const isSubdomain = Boolean(
    hostname &&
      !isMainDomain &&
      ((isRootLocal && hostname.endsWith(".localhost")) ||
        hostname.endsWith(`.${rootDomain}`))
  );

  let subdomain = "";
  if (isSubdomain) {
    subdomain = hostname
      .replace(new RegExp(`\\.${rootDomain.replace(/\./g, "\\.")}$`), "")
      .split(".")[0];
  }

  return {
    hostname,
    rootDomain,
    isMainDomain,
    isSubdomain,
    subdomain: normalizeSubdomain(subdomain),
  };
};

export const getPreferredAuthAction = () =>
  getHostInfo().isSubdomain ? "login" : "signup";

const readNested = (obj, path) =>
  path.reduce(
    (acc, key) =>
      acc && typeof acc === "object" && key in acc ? acc[key] : undefined,
    obj
  );

export const extractSubdomainFromSignupResponse = (response, email = "") => {
  const payload = response?.data || {};
  const candidates = [
    payload.subdomain,
    payload.tenant,
    payload.slug,
    payload.workspace_slug,
    readNested(payload, ["workspace", "subdomain"]),
    readNested(payload, ["workspace", "slug"]),
    readNested(payload, ["organization", "subdomain"]),
    readNested(payload, ["organization", "slug"]),
  ];

  const domainUrl = payload.domain_url || payload.url || payload.workspace_url;
  if (domainUrl) {
    try {
      const host = new URL(domainUrl).hostname;
      const label = host.split(".")[0];
      candidates.unshift(label);
    } catch (error) {
      // Keep candidate parsing resilient when API returns a non-URL string.
    }
  }

  for (const value of candidates) {
    const clean = normalizeSubdomain(value);
    if (clean && !MAIN_HOST_ALIASES.includes(clean)) return clean;
  }

  const emailDomainLabel = String(email).split("@")[1]?.split(".")[0];
  return normalizeSubdomain(emailDomainLabel);
};

export const buildTenantUrl = (subdomain, path = "/") => {
  if (typeof window === "undefined") return "";
  const cleanSubdomain = normalizeSubdomain(subdomain);
  if (!cleanSubdomain) return "";

  const { protocol, port } = window.location;
  const { rootDomain } = getHostInfo();
  const root = rootDomain === "127.0.0.1" || rootDomain === "::1" ? "localhost" : rootDomain;
  const portPart = port ? `:${port}` : "";
  const targetPath = path.startsWith("/") ? path : `/${path}`;

  return `${protocol}//${cleanSubdomain}.${root}${portPart}${targetPath}`;
};
