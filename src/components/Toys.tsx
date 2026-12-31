import { Fingers } from "./Fingers";
import { Calculator } from "./toys/Calculator";
import { Meetings } from "./toys/Meetings";
import { Rating } from "./toys/Rating";
import { Squisher } from "./toys/Squisher";

export function Toys() {
  return (
    <section className="toys" id="toys" data-handy="toys">
      <h2 className="squash">Useful tools</h2>
      <p className="lead">Four small products. Each one does exactly what it promises. Nothing you type leaves this page.</p>
      <Squisher />
      <div className="toy-row">
        <Calculator />
        <Meetings />
        <Rating />
      </div>
      <Fingers color="var(--hivis)" />
    </section>
  );
}
