// Never import this module into Client Components.
export const INVESTOR_INTERNAL_PATH = "/toushi/materials";
export const INVESTOR_ART = "/hero/yotsuba-club-entrance-rita.webp";
export const INVESTOR_ROBOTS = "noindex, nofollow, noarchive, nosnippet, noimageindex";
export function investorMaterialsPath(label = process.env.INVESTOR_PATH_LABEL) {
  return label && /^[0-9]{1,16}$/.test(label) ? "/folia-aurea-" + label : null;
}
export function isInvestorPortal(portal: string) {
  return investorMaterialsPath() === "/" + portal;
}
