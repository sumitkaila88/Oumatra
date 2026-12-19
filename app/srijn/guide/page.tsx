import { serviceMetadata } from "../metadata";
import Library from "./library";
export const metadata = serviceMetadata(
  "/guide",
  "service guide",
  "Explore OUMATRA’s proposed SRIJN service terms, billing, support, ownership and cancellation policies.",
);
export default function Guide() {
  return <Library />;
}
