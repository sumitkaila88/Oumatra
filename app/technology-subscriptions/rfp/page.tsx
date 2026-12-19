import { root } from "../model";
import Brief from "./brief";
export const metadata = { title: "Project brief · V2 preview", alternates: { canonical: root + "/rfp" } };
export default function Page() {
  return <Brief />;
}
