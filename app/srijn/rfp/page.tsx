import { serviceMetadata } from "../metadata";
import Brief from "./brief";
export const metadata = serviceMetadata(
  "/rfp",
  "project brief",
  "Prepare and download a SRIJN project brief for OUMATRA’s proposed subscription service. Your answers stay on your device.",
);
export default function Page() {
  return <Brief />;
}
