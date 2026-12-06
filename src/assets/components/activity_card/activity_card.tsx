// CSS
import './activity_card.css';

// type
type ActivityCardProps = {
    icon: React.ReactNode,
    title: string,
    time: string,
    description: string
}

export default function ActivityCard({ icon, title, time, description }:ActivityCardProps) {
    return (
        <article className="activity-card">
            <div className="activity-card__header">
                <div className="activity-card__title-group">
                    <span className="activity-card__icon">
                        {icon}
                    </span>
                    <h3 className="activity-card__title">{title}</h3>
                </div>
                
                <span className="activity-card__time">{time}</span>
            </div>

            <p className="activity-card__description">
                {description}
            </p>
        </article>
    );
}