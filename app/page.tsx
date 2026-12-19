import { conceptName } from "@/lib/site";
import Link from "next/link";
import { Companies } from "@/components/home/companies";
import { Studio } from "@/components/studio";
import { Closing } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { Manifesto } from "@/components/home/manifesto";
import { Origin } from "@/components/home/origin";
import { Purpose } from "@/components/home/purpose";
import { Values } from "@/components/home/values";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Companies />
      <Studio />
      <section className="subscription-promo" aria-labelledby="subscription-promo-title">
        <div className="frame">
          <div>
            <p>{conceptName} · Concept preview</p>
            <h2 id="subscription-promo-title">Your business evolves.<br /><em>Your technology should too.</em></h2>
          </div>
          <div>
            <span>Explore a custom design and flexible billing for your website, apps and AI tools, with ongoing improvements as your business grows.</span>
            <Link href="/technology-subscriptions">Explore the concept <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <Purpose />
      <Values />
      <Origin />
      <Manifesto />
      <Closing />
    </main>
  );
}
