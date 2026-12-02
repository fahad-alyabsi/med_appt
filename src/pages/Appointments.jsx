
import { useState } from 'react';
import FindDoctorSearch from '../components/FindDoctorSearch';
import DoctorCard from '../components/DoctorCard';
import AppointmentForm from './AppointmentForm';
import { showNotification } from '../components/Notification';
import './Appointments.css';

const initialDoctors = [
  {
    id: 1,
    name: 'Dr. James Wilson',
    specialty: 'Cardiology',
    experience: 12,
    date: '2026-12-10',
    time: '10:00',
    status: 'Upcoming'
  },
  {
    id: 2,
    name: 'Dr. Michael Brown',
    specialty: 'Dermatology',
    experience: 8,
    date: '2026-12-12',
    time: '11:30',
    status: 'Upcoming'
  },
  {
    id: 3,
    name: 'Dr. Robert Smith',
    specialty: 'Neurology',
    experience: 15,
    date: '2026-12-15',
    time: '14:00',
    status: 'Upcoming'
  }
];

function Appointments() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [filteredDoctors, setFilteredDoctors] = useState(initialDoctors);

  const handleSearch = ({ searchTerm, specialty }) => {
    const results = doctors.filter((doctor) => {
      const matchesName = doctor.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesSpecialty =
        specialty === 'All' || doctor.specialty === specialty;

      return matchesName && matchesSpecialty;
    });

    setFilteredDoctors(results);
  };

  const handleBooking = (data) => {
    const newAppointment = {
      id: Date.now(),
      name: data.name,
      phone: data.phone,
      specialty: 'General Consultation',
      experience: 0,
      date: data.date,
      time: data.time,
      status: 'Upcoming'
    };

    setDoctors((prev) => [...prev, newAppointment]);
    setFilteredDoctors((prev) => [...prev, newAppointment]);

    showNotification('Appointment booked successfully!');
  };

  const handleCancel = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this appointment?'
    );

    if (!confirmed) return;

    setDoctors((prev) => prev.filter((doctor) => doctor.id !== id));
    setFilteredDoctors((prev) => prev.filter((doctor) => doctor.id !== id));

    showNotification('Appointment cancelled successfully!');
  };

  return (
    <main className="appointments-page">
      <section className="container">
        <div className="appointments-heading">
          <span>STAYHEALTHY SERVICES</span>
          <h1>Find Your Doctor</h1>
          <p>Search for healthcare professionals and book your appointment.</p>
        </div>

        <FindDoctorSearch
          doctors={initialDoctors}
          onSearch={handleSearch}
        />

        <div className="doctor-list">
          <h2>Available Doctors</h2>

          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onCancel={handleCancel}
              />
            ))
          ) : (
            <p className="empty-results">No doctors found.</p>
          )}
        </div>

        <AppointmentForm onSubmit={handleBooking} />
      </section>
    </main>
  );
}

export default Appointments;
