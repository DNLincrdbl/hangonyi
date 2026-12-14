import { InlineScript } from "./inline-script";
import { IntroController } from "./intro-controller";
import { INTRO_KEY } from "@/lib/intro";

const WORD = "Hangonyi";

/**
 * Betöltő: a név betűnként előtűnik a sötétből, alatta egy vékony vonal és az évszám,
 * aztán a függöny elhalványul a gyertyafényes terem fölül.
 * Munkamenetenként egyszer fut, csökkentett mozgásnál és JS nélkül nem blokkol.
 */
export function IntroLoader() {
  return (
    <>
      <InlineScript
        html={`try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-seen")}catch(e){}`}
      />
      <div id="intro" className="intro" aria-hidden="true">
        <div className="grid justify-items-center gap-6 px-6">
          <p className="intro-word display text-[clamp(3.5rem,13vw,9rem)] leading-none">
            {WORD.split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
                {ch}
              </span>
            ))}
          </p>
          <span className="intro-rule block h-px w-40 bg-tornac" />
          <p className="intro-sub smallcaps text-krem-2">Pizzéria és vendégház, 1735</p>
        </div>
      </div>
      <IntroController />
    </>
  );
}
