
import { UserRound, CalendarDays, XCircle } from 'lucide-react';

function DoctorCard({ doctor, onCancel }) {
  return (
    <article className="doctor-card">
      <div className="doctor-avatar">
        <UserRound size={35} />
      </div>

      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <span>{doctor.specialty}</span>
        <p>{doctor.experience} years of experience</p>
        <p className="doctor-date">
          <CalendarDays size={15} />
          {doctor.date} at {doctor.time}
        </p>
      </div>

      <div className="doctor-card-actions">
        <span className={`appointment-status ${doctor.status}`}>
          {doctor.status}
        </span>

        {doctor.status === 'Upcoming' && (
          <button
            className="cancel-btn"
            onClick={() => onCancel(doctor.id)}
          >
            <XCircle size={16} />
            Cancel Appointment
          </button>
        )}
      </div>
    </article>
  );
}

export default DoctorCard;
