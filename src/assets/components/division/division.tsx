// CSS
import './division.css';

// ICONS
import { FaSnowflake } from "react-icons/fa";


export default function Division() {
    return (
        <div className='division'>
            <span className='division__space' />
            <FaSnowflake className='division__space__icon' />
            <span className='division__space' />
        </div>
    );
};