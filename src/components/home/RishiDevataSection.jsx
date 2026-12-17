import React from "react";
import { Link } from "react-router-dom";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";

import rishiVishwamitra from "../../assets/images/library/rishis/rishi-vishwamitra.jpg";
import rishiVashishtha from "../../assets/images/library/rishis/rishi-vashishtha.jpg";
import rishiAtri from "../../assets/images/library/rishis/rishi-atri.jpg";
import rishiBharadwaja from "../../assets/images/library/rishis/rishi-bharadwaja.jpg";
import rishiGautama from "../../assets/images/library/rishis/rishi-gautama.jpg";
import rishiKashyapa from "../../assets/images/library/rishis/rishi-kashyapa.jpg";
import devataAgni from "../../assets/images/library/rishis/devata-agni.jpg";
import devataIndra from "../../assets/images/library/rishis/devata-indra.jpg";
import devataVaruna from "../../assets/images/library/rishis/devata-varuna.jpg";
import devataSurya from "../../assets/images/library/rishis/devata-surya.jpg";

const RISHI_DEVATA_LIST = [
  { id: "vishwamitra", name: "विश्वामित्र", image: rishiVishwamitra, path: "/scholars" },
  { id: "vashishtha", name: "वशिष्ठ", image: rishiVashishtha, path: "/scholars" },
  { id: "atri", name: "अत्रि", image: rishiAtri, path: "/scholars" },
  { id: "bharadwaja", name: "भारद्वाज", image: rishiBharadwaja, path: "/scholars" },
  { id: "gautama", name: "गौतम", image: rishiGautama, path: "/scholars" },
  { id: "kashyapa", name: "कश्यप", image: rishiKashyapa, path: "/scholars" },
  { id: "agni", name: "अग्नि", image: devataAgni, path: "/library/mantra" },
  { id: "indra", name: "इन्द्र", image: devataIndra, path: "/library/mantra" },
  { id: "varuna", name: "वरुण", image: devataVaruna, path: "/library/mantra" },
  { id: "surya", name: "सूर्य", image: devataSurya, path: "/library/mantra" },
];

export default function RishiDevataSection() {
  return (
    <section className="px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="Explore by Rishi & Devata" />

      <div className="flex overflow-x-auto gap-4 pb-2 snap-x snap-mandatory scrollbar-none xl:grid xl:grid-cols-10 xl:gap-3 xl:overflow-visible xl:pb-0 xl:justify-items-center">
        {RISHI_DEVATA_LIST.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className="group shrink-0 snap-start flex flex-col items-center text-center focus:outline-none min-w-[74px] xl:min-w-0"
          >
            <div className="w-[72px] h-[72px] rounded-full p-[2.5px] bg-gradient-to-b from-[#E8C56E] to-[#C98A12] shadow-[0_2px_8px_rgba(120,60,10,0.14)] group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#FFF9EF] bg-[#FFF6E0]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <span className="mt-1.5 font-serif text-[13px] font-semibold text-[#3A2A1E] group-hover:text-[#7E0F15] transition-colors">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
