// CSS
import './info.css';

// ICONS
import { IoMdInformationCircle } from "react-icons/io";
import { FaCalendarCheck } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { FiClock } from "react-icons/fi";
import { GiClothes } from "react-icons/gi";

export default function Info() {
    return (
        <section className='info'>
            <span style={{ display: "flex", alignItems: "center", width: "100%", gap: ".5rem", color: "var(--gold)", marginBottom: "2rem" }}>
                <IoMdInformationCircle style={{ fontSize: "1.2rem" }} />
                <p style={{ fontSize: ".8rem" }}>INFORMACIÓN</p>
                <div style={{ width: "100%", height: "1px", backgroundColor: "var(--gold)", flex: "1", display: "flex", zIndex: 5 }} />
            </span>

            <section className='info__section'>
                <div>
                    <span>
                        <FaCalendarCheck />
                    </span>
                    <p>Martes 22 de Diciembre 2026</p>
                </div>

                <div>
                    <span>
                        <CiLocationOn />
                    </span>
                    <p>Estocolmo 30</p>
                </div>

                <div>
                    <span>
                        <FiClock />
                    </span>
                    <p>15:00</p>
                </div>

                <div>
                    <span>
                        <GiClothes />
                    </span>
                    <p>Vestimenta formal o gala</p>
                </div>

            </section>
        </section>
    );
};