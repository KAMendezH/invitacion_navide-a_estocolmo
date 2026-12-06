// CSS
import './main_section.css';
// COMPONENTS
import SectionEmpty from "../components/section__empty/section__empty";
import TimelineSection from '../components/timeline__section/timeline__section';
import LastImage from './last_image/last_image';
import Info from './info/info';
// IMGS
import nieve from '../../../public/nieve.svg';

export default function MainSection() {
    return (
        <section style={{margin:"0 auto", backgroundColor: "#cf2323"}}>
            {/* <SectionEmpty /> */}
            <div className="MainSection__content">
                <img src={nieve} className='MainSection__img' />

                <Info />
                <TimelineSection />
                <h1 style={{fontFamily: "var(--titles-font)", fontSize:"1.6rem", marginTop: "3rem", marginBottom: "2rem", textAlign: "center", color: "var(--gold)", textDecoration: "underline"}}>¡¡Confirma tu asistencia!!</h1>
                <LastImage />
            </div>
        </section>
    );
}