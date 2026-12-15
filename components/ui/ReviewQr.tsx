import QRCode from "qrcode";
import { GOOGLE_REVIEW_URL, SITE_URL } from "@/lib/site";

export const reviewTarget = () => GOOGLE_REVIEW_URL || `${SITE_URL}/avis`;

/** QR code vectoriel généré côté serveur (aucun service tiers, aucun traceur). */
export function ReviewQr({ size = 160, label = "QR code pour laisser un avis" }: { size?: number; label?: string }) {
  let svg = "";
  QRCode.toString(reviewTarget(), { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0b2d55", light: "#ffffff" } }, (_e, s) => { svg = s ?? ""; });
  return <span role="img" aria-label={label} className="block [&>svg]:size-full" style={{ width: size, height: size }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
