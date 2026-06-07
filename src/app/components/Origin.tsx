import brianImg from "../../../Githinji.jpg";
import brendaImg from "../../../Brenda.jpg";
import yassirImg from "../../../Yassir.jpg";
import dancanImg from "../../../Dancan.jpg";
import maureenImg from "../../../Maureen.jpg";
import ririImg from "../../../riri.jpeg";

const founders = [
  { name: "Brian Githinji", img: brianImg },
  { name: "Brenda Gathoni", img: brendaImg },
  { name: "Yassir Haruna", img: yassirImg },
  { name: "Dancan Odhiambo", img: dancanImg },
  { name: "Maureen Wanjiku", img: maureenImg },
  { name: "Emmanuel Riri", img: ririImg },
];

export function Origin() {
  return (
    <section id="origin" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl text-center mb-12">
          <span className="text-orange-600">
            Our Origin
          </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-8 mb-14">
          {founders.map(({ name, img }) => (
            <div key={name} className="flex flex-col items-center gap-3">
              <img
                src={img}
                alt={name}
                className="w-28 h-28 rounded-full object-cover shadow-lg border-4 border-orange-100"
              />
              <span className="text-sm text-gray-700 font-medium text-center">{name}</span>
            </div>
          ))}
        </div>

        <p className="text-lg text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
          In many marginalized communities, pregnancy still means long journeys to distant clinics,
          delayed diagnoses, and silent complications that arrive too late to prevent. MAMA-LENS-AI
          was born from the belief that no mother should lose her life because help was too far away.
          Inspired by the resilience of pregnant women in underserved communities, six students from
          Mount Kenya University, Brian Githinji, Brenda Gathoni, Maureen Wanjiku, Yassir Haruna,
          Dancan Odhiambo and Emmanuel Riri, developed a project seeks to turn everyday technology
          into a lifeline — using AI and computer vision to detect maternal health risks early,
          empower community healthcare workers, and give every mother a better chance at a safe
          pregnancy and childbirth.
        </p>
      </div>
    </section>
  );
}
