import { root } from "../model";
import Library from "./library";
export const metadata = { title: "Service guide · Drafts", alternates: { canonical: root + "/guide" } };
export default function Guide() {
  return <Library />;
}
