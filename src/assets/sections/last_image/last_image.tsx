// CSS
import './last_image.css';

// COMPONENTS
import Countdown from '../../components/cuents_regresiva/cuenta_regresiva';


export default function LastImage() {
    return (
        <section className='last__image'>
            <div className='last__image__div'>
                
                <Countdown
                    targetDate="2026-12-22T15:00:00-06:00"
                    label="Cuenta regresiva..."
                    finishedMessage="¡Feliz Navidad! Ya empezó la celebración"
                />
            </div>
        </section>
    );
};