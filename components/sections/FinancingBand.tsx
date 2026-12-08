import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonGhost } from "@/components/ui/Buttons";

export function FinancingBand() {
  return (
    <section className="border-t border-[rgba(255,255,255,0.07)] bg-[#0E100E] py-[clamp(48px,6vw,88px)]">
      <div className="mx-auto flex max-w-[1300px] flex-wrap items-end justify-between gap-8 px-[clamp(20px,5vw,56px)]">
        <Reveal>
          <div className="max-w-[640px]">
            <Eyebrow>Financing</Eyebrow>
            <h2 className="mt-5 max-w-[20ch] text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-balance">
              Financing available through Hearth.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[#9CA098] text-pretty">
              Qualified customers can review financing options with Hearth, an independent financing partner. Gallagher Restoration does not set the rates, terms, or approval decisions.
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <ButtonGhost href="/financing">Get Financing</ButtonGhost>
        </Reveal>
      </div>
    </section>
  );
}
