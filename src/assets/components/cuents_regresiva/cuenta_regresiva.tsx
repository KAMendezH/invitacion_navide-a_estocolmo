import { useEffect, useState } from "react";
import "./cuenta_regresiva.css";

type countdowntypes = {
    targetDate: string,
    label: string, 
    finishedMessage: string
}
function getTimeLeft(targetDate:string) {
    const target = new Date(targetDate).getTime();
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
        return {
            isFinished: true,
            days: "00",
            hours: "00",
            minutes: "00",
            seconds: "00",
        };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
        isFinished: false,
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
    };
}

export default function Countdown({
    targetDate,
    label = "Falta muy poco",
    finishedMessage = "¡Llegó el momento de celebrar!",
}:countdowntypes) {
    const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

    useEffect(() => {
        setTimeLeft(getTimeLeft(targetDate));

        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft(targetDate));
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    if (timeLeft.isFinished) {
        return (
            <div className="countdown countdown--finished">
                <p className="countdown__finished-text">{finishedMessage}</p>
            </div>
        );
    }

    const units = [
        { value: timeLeft.days, label: "Días" },
        { value: timeLeft.hours, label: "Horas" },
        { value: timeLeft.minutes, label: "Min" },
        { value: timeLeft.seconds, label: "Seg" },
    ];

    return (
        <div className="countdown">
            <span className="countdown__label">{label}</span>

            <div className="countdown__grid">
                {units.map((unit, index) => (
                    <div className="countdown__item-wrapper" key={unit.label}>
                        <div className="countdown__box">
                            <span className="countdown__number">{unit.value}</span>
                            <span className="countdown__unit">{unit.label}</span>
                        </div>

                        {index < units.length - 1 && (
                            <span className="countdown__separator" aria-hidden="true">
                                :
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}


