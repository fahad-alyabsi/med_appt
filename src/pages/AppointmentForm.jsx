
function AppointmentForm({ onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    onSubmit({
      name: formData.get('name'),
      phone: formData.get('phone'),
      date: formData.get('date'),
      time: formData.get('time')
    });

    e.target.reset();
  };

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h2>Book an Appointment</h2>
      <p>Enter your details to schedule your visit.</p>

      <div className="form-group">
        <label htmlFor="appointment-name">Full Name</label>
        <input
          id="appointment-name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointment-phone">Phone Number</label>
        <input
          id="appointment-phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointment-date">Appointment Date</label>
        <input
          id="appointment-date"
          name="date"
          type="date"
          min={new Date().toISOString().split('T')[0]}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointment-time">Appointment Time</label>
        <input
          id="appointment-time"
          name="time"
          type="time"
          required
        />
      </div>

      <button type="submit" className="auth-submit">
        Confirm Appointment
      </button>
    </form>
  );
}

export default AppointmentForm;
