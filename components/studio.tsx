import Image from "next/image";
import Link from "next/link";

const capabilities = [
  ["Product design", "Map the steps your customers take and test the design with a working prototype."],
  ["Mobile apps", "Build and launch apps for iOS and Android."],
  ["Web applications", "Give customers a place to explore your services, make bookings or manage their accounts."],
  ["Custom software", "Build tools around the way your team handles day-to-day work."],
];

export function Studio({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className={standalone ? "studio studio--page" : "studio"} aria-labelledby="studio-title">
      <div className="frame">
        <header>
          <p className="eyebrow">OUMATRA Studio</p>
          <Heading id="studio-title">Your vision. <em>Our craft.</em></Heading>
          <p>We work with businesses to design, build and launch websites, mobile apps and custom software.</p>
          <Link href={standalone ? "/contact" : "/studio"}>
            {standalone ? "Start a project" : "Explore the studio"} <span aria-hidden="true">→</span>
          </Link>
        </header>
        {standalone && (
          <dl className="studio-services" aria-label="Our capabilities">
            {capabilities.map(([name, description]) => (
              <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        )}
        <article id="spinecia" className="studio-project">
          <div>
            <p className="eyebrow">Selected work · Healthcare</p>
            <h3>Spinecia Rehab</h3>
            <p>We built a web application for a physiotherapy clinic in Faridabad. Patients can explore treatments, find the clinic and request an appointment from their phone or computer.</p>
            <a href="https://spineciarehab.com/">Visit Spinecia Rehab <span aria-hidden="true">↗</span></a>
          </div>
          <div className="studio-preview">
            <Image src="/work/spinecia-desktop.jpg" alt="Spinecia Rehab homepage on desktop" width={1440} height={900} sizes="(max-width: 760px) 85vw, 48vw" />
            <Image src="/work/spinecia-mobile.jpg" alt="Mobile layout with appointment and contact options" width={390} height={844} sizes="(max-width: 760px) 20vw, 12vw" />
          </div>
        </article>
      </div>
    </section>
  );
}
