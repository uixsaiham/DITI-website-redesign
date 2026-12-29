import Image from "next/image";
import Icon from "./Icon";
import Pixels from "./Pixels";

/**
 * Full-bleed photo band with an overlapping gold editorial block
 * (SOAS pattern): the UK destination at the end of the pathway.
 */
export default function UkBand() {
  return (
    <section className="uk-band" aria-labelledby="uk-band-title">
      <div className="uk-photo">
        <Image src="/images/uk-city-towers.jpg" alt="The towers of the City of London above the rooftops on a bright day" fill sizes="100vw" />
        <Pixels map="skyline" cell={40} />
      </div>
      <div className="site-wrap uk-inner">
        <div className="uk-block" data-anim="fade-up">
          <span className="uk-ring" aria-hidden="true" />
          <h2 id="uk-band-title">
            Start in Dhaka. <br className="h-br" /><em>Graduate in the UK.</em>
          </h2>
          <p>
            Complete Years 1 and 2 at DITI, then top up to a full UK Bachelor&apos;s degree in your final year, subject to
            partner university approval.
          </p>
          <a href="#pathway" className="btn btn-navy">
            How the pathway works <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
