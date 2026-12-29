import Image from "next/image";
import { amenities, campusAreas, facilities } from "@/data/content";
import { StepSeam } from "./Steps";

/** The planned campus at a glance: where it will be, what is planned, what else is included. Nothing is hidden. */
export default function Campus() {
  return (
    <section className="campus" id="campus">
      <div className="campus-top">
        <div className="campus-copy">
          <h2 data-anim="fade-up">
            A professional international <br className="h-br" />
            study centre in Dhaka
          </h2>
          <p data-anim="fade-up" data-delay="100">
            Our flagship campus is planned for the Banani, Mohakhali or Gulshan-1 area: easy to reach, trusted by parents,
            with a strong international presence.
          </p>
          <div className="campus-areas" data-anim="fade-up" data-delay="150">
            <h3>Planned areas</h3>
            <ul>
              {campusAreas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="campus-photo">
          <Image src="/images/campus-open-floor.jpg" alt="Bright open floor with people working at a shared table" fill sizes="(max-width: 1000px) 100vw, 55vw" />
          <StepSeam />
        </div>
      </div>
      <ul className="plan">
        {facilities.map((f) => (
          <li key={f.name}>
            <span className="plan-photo">
              <Image src={f.image} alt={f.alt} fill sizes="(max-width: 700px) 40vw, (max-width: 1000px) 50vw, 25vw" style={{ objectPosition: f.at }} />
            </span>
            <div className="plan-text">
              <h3>{f.name}</h3>
              <strong>{f.value}</strong>
              <p>{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="site-wrap campus-also">
        <h3>Also planned</h3>
        <ul>
          {amenities.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p>Illustrative images: final campus to be announced</p>
      </div>
    </section>
  );
}
