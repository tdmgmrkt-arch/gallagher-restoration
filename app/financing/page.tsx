import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonPrimary } from "@/components/ui/Buttons";
import { HEARTH, PHONE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing | Gallagher Restoration Co.",
  description:
    "Financing for restoration work is available through Hearth. Check your options with Hearth. Gallagher Restoration does not set rates or guarantee approval.",
  alternates: { canonical: "/financing" },
};

const STEPS = [
  {
    kicker: "01",
    title: "See what Hearth offers",
    body: "Check Your Rate opens Hearth’s application in a new tab. You review options directly with Hearth, not with a Gallagher salesperson.",
  },
  {
    kicker: "02",
    title: "Hearth makes the decision",
    body: "Approval, rates, and terms come from Hearth and its lending partners. Gallagher Restoration does not approve applications and does not quote a rate.",
  },
  {
    kicker: "03",
    title: "The restoration job stays the same",
    body: "Financing is a way to pay for work you have already scoped with us. An active water, fire, or mold emergency is still a phone call — financing does not replace dispatch.",
  },
];

export default function FinancingPage() {
  return (
    <>
      <PageHero
        eyebrow="Financing through Hearth"
        title="Financing for"
        accent="Restoration Work"
        intro="Gallagher Restoration customers can apply for financing through Hearth. Checking options does not guarantee approval, and we do not advertise a rate."
        crumbs={[{ label: "Home", href: "/" }, { label: "Financing" }]}
        backgroundImage="/reconstruction-hero.webp"
        backgroundAlt="Interior reconstruction underway in a Southern California home"
        backgroundPosition="center 60%"
      />

      <section className="bg-[#0B0C0B] py-[clamp(64px,8vw,120px)]">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-start gap-[clamp(36px,5vw,80px)] px-[clamp(20px,5vw,56px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <Reveal>
            <div>
              <Eyebrow>How It Works</Eyebrow>
              <h2 className="mt-6 max-w-[16ch] text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-balance">
                A third party handles the financing.
              </h2>
              <p className="mt-6 max-w-[48ch] text-[16px] leading-[1.75] text-[#C2C6BC] text-pretty">
                Hearth is an independent financing partner. Gallagher Restoration does not lend money, set interest rates, or decide who is approved. If you want to see whether financing is available for your job, start with Hearth.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonPrimary
                  href={HEARTH.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check Your Rate
                </ButtonPrimary>
              </div>
              <p className="mt-4 max-w-[46ch] font-mono text-[11px] uppercase leading-[1.6] tracking-[0.12em] text-[#7E837A]">
                Opens Hearth in a new tab. Approval is not guaranteed.
              </p>
            </div>
          </Reveal>
          <div className="flex flex-col">
            {STEPS.map((step, i) => (
              <Reveal key={step.kicker} delay={i * 80}>
                <div
                  className={[
                    "py-[clamp(22px,2.4vw,32px)]",
                    i === 0 ? "" : "border-t border-[rgba(255,255,255,0.09)]",
                  ].join(" ")}
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8ECE34]">
                    {step.kicker}
                  </div>
                  <h3 className="mt-3 text-[clamp(20px,2.2vw,28px)] font-bold tracking-[-0.025em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.75] text-[#9CA098] text-pretty">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.07)] bg-[#0E100E] py-[clamp(48px,6vw,88px)]">
        <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-6 px-[clamp(20px,5vw,56px)]">
          <p className="max-w-[62ch] text-[15px] leading-[1.7] text-[#9CA098] text-pretty">
            Water in the house, smoke in the walls, or mold you can see? Call{" "}
            <a href={PHONE.href} className="font-semibold text-[#F4F5F1] hover:text-[#8ECE34]">
              {PHONE.display}
            </a>
            . A person answers 24/7. Financing can wait until the scope is written.
          </p>
          <ButtonPrimary href={HEARTH.url} target="_blank" rel="noopener noreferrer">
            Get Financing
          </ButtonPrimary>
        </div>
      </section>
    </>
  );
}
