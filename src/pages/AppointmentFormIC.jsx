
function AppointmentFormIC({ onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    onSubmit({
      name: formData.get('name'),
      phone: formData.get('phone')
    });

    e.target.reset();
  };

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h2>Patient Information</h2>
      <p>Please provide your contact details.</p>

      <div className="form-group">
        <label htmlFor="patient-name">Name</label>
        <input
          id="patient-name"
          name="name"
          type="text"
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="patient-phone">Phone Number</label>
        <input
          id="patient-phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          required
        />
      </div>

      <button type="submit" className="auth-submit">
        Submit Information
      </button>
    </form>
  );
}

export default AppointmentFormIC;
