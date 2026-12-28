import LifeLift from "./LifeLift";
import SectionHead from "./SectionHead";

/** Student life in four stories, from first day to graduation. */
export default function LifeAtDiti() {
  return (
    <section className="section section-dark life" id="life">
      <div className="site-wrap">
        <SectionHead
          light
          title={
            <>
              Where ambition meets <span className="u-line">opportunity</span>
            </>
          }
          text="Study, build and grow with people who share your drive, in Dhaka and beyond."
        />
      </div>
      <LifeLift />
      <p className="site-wrap life-note">Illustrative photography</p>
    </section>
  );
}
