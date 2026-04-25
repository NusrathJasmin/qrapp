const baseURLFunc = () => {
	const url = window.location.origin.split(':3000')[0];
	// console.log(url)
	if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
		return process.env.REACT_APP_API_URL;
	}
		return url;
	
};

export const baseURL = baseURLFunc();
// export const baseURL = 'https://envirol.abacitechs.com'
// export const baseURL = window.location.origin

const baseURLCreator = () => {
	const url = window.location.origin.split(':3000')[0];
	if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
		return `${url}:3000`;
	} 
		return url;
	
};

export const baseURLForFrontend = baseURLCreator();

/** Full URL for dynamic page QRs (`/pages/:code`). Accepts a bare code or an absolute URL. */
export function buildPagesDestinationUrl(shortCodeOrUrl) {
  const raw = String(shortCodeOrUrl || "").trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  const code = raw.replace(/^\/?pages\/?/i, "").replace(/^\/+/, "");
  const root = String(baseURLForFrontend || "").replace(/\/+$/, "");
  return `${root}/pages/${code}`;
}

export const buildPdfDestinationUrl = buildPagesDestinationUrl;
