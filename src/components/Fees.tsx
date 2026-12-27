import { fees } from "@/data/content";
import FeeReveal from "./FeeReveal";
import SectionHead from "./SectionHead";

export default function Fees() {
  return (
    <section className="section section-soft" id="fees">
      <div className="site-wrap">
        <SectionHead
          title={
            <>
              Clear fees. <span className="u-line">Staged payments.</span>
            </>
          }
          text={`£${fees.total.toLocaleString("en-GB")} in total tuition, paid in stages. Drag the slider to see what you pay and when.`}
        />

        <FeeReveal />
      </div>
    </section>
  );
}
