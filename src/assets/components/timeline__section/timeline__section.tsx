// CSS
import './timeline__section.css';

// COMPONENTS
import Division from '../division/division';
import ActivityCard from '../activity_card/activity_card';
// ICONS
import { CiClock2 } from "react-icons/ci";
import { IoMdRestaurant, IoIosRibbon  } from "react-icons/io";
import { IoGiftSharp } from "react-icons/io5";
import { GiPinata } from "react-icons/gi";
import { FaMusic } from "react-icons/fa";

export default function TimelineSection() {
    return (
        <section className="timelineSection">
            {/* <Division /> */}
            <span style={{ display: "flex", alignItems: "center", width: "100%", gap: ".5rem", color: "var(--gold)", marginBottom: ".5rem" }}>
                <CiClock2 style={{ fontSize: "1.2rem" }} />
                <p style={{ fontSize: ".8rem" }}>HORARIOS</p>
                <div style={{ width: "100%", height: "1px", backgroundColor: "var(--gold)", flex: "1", display: "flex", zIndex: 5 }} />
            </span>

            <h1>Conoce los horarios de las <b style={{ color: "var(--gold)" }}>actividades</b></h1>

            <div className='timeline__cards__container' id='#actividades'>
                <ActivityCard
                    icon={<IoMdRestaurant />}
                    title="Comida"
                    time="3:00 PM"
                    description="Disfrutaremos de costilla en adobo, rollo de carne, ponche calientito y mucho más."
                />

                <ActivityCard
                    icon={<IoGiftSharp />}
                    title="Juegos"
                    time="4:30 PM"
                    description="Participa en los diferentes juegos y dinámicas."
                />

                <ActivityCard
                    icon={<GiPinata />}
                    title="Piñatas"
                    time="5:30 PM"
                    description="Hora de romper las piñatas y repartición de dulceros."
                />

                <ActivityCard
                    icon={<IoIosRibbon  />}
                    title="Rifa"
                    time="6:30 PM"
                    description="Prueba tu suerte en la rifa navideña."
                />
                
                <ActivityCard
                    icon={<FaMusic  />}
                    title="Baile"
                    time="7:30 PM"
                    description="Tiempo dedicado para aquellos que quieran disfrutar de la música y del baile."
                />

            </div>

        </section>
    );
};