
import {
  UserRound,
  CalendarDays,
  XCircle,
  MessageSquare
} from 'lucide-react';

function DoctorCard({ doctor, appointments, onCancel, onGiveReview }) {
  const reviewGiven = Boolean(doctor.reviewData);

  const handleCancel = () => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this appointment?'
    );

    if (!confirmed) return;

    // Remove the appointment from the appointments state data.
    const updatedAppointments = appointments.filter(
      (appointment) => appointment.id !== doctor.id
    );

    // Update localStorage.
    localStorage.setItem(
      'appointments',
      JSON.stringify(updatedAppointments)
    );

    // Update the parent component state.
    onCancel(doctor.id);
  };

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
            onClick={handleCancel}
          >
            <XCircle size={16} />
            Cancel Appointment
          </button>
        )}

        <button
          type="button"
          className="cancel-btn"
          disabled={reviewGiven}
          onClick={() => onGiveReview(doctor.id)}
        >
          <MessageSquare size={16} />
          {reviewGiven ? 'Review Given' : 'Give Review'}
        </button>
      </div>
    </article>
  );
}

export default DoctorCard;
