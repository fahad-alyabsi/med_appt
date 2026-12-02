
import { useState } from 'react';
import FindDoctorSearch from '../components/FindDoctorSearch';
import DoctorCard from '../components/DoctorCard';
import Popup from '../components/Popup';
import GiveReviews from './GiveReviews';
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
    status: 'Upcoming',
    reviewData: null
  },
  {
    id: 2,
    name: 'Dr. Michael Brown',
    specialty: 'Dermatology',
    experience: 8,
    date: '2026-12-12',
    time: '11:30',
    status: 'Upcoming',
    reviewData: null
  },
  {
    id: 3,
    name: 'Dr. Robert Smith',
    specialty: 'Neurology',
    experience: 15,
    date: '2026-12-15',
    time: '14:00',
    status: 'Upcoming',
    reviewData: null
  }
];

function getSavedAppointments() {
  try {
    const saved = localStorage.getItem('appointments');
    return saved ? JSON.parse(saved) : initialDoctors;
  } catch {
    return initialDoctors;
  }
}

function Appointments() {
  const [doctors, setDoctors] = useState(getSavedAppointments);
  const [filteredDoctors, setFilteredDoctors] = useState(getSavedAppointments);
  const [selectedReportId, setSelectedReportId] = useState(null);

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
      status: 'Upcoming',
      reviewData: null
    };

    const updatedAppointments = [...doctors, newAppointment];

    setDoctors(updatedAppointments);
    setFilteredDoctors(updatedAppointments);

    localStorage.setItem(
      'appointments',
      JSON.stringify(updatedAppointments)
    );

    showNotification('Appointment booked successfully!');
  };

  const handleCancel = (id) => {
    const updatedAppointments = doctors.filter(
      (doctor) => doctor.id !== id
    );

    setDoctors(updatedAppointments);
    setFilteredDoctors((prev) =>
      prev.filter((doctor) => doctor.id !== id)
    );

    localStorage.setItem(
      'appointments',
      JSON.stringify(updatedAppointments)
    );

    showNotification('Appointment cancelled successfully!');
  };

  const handleGiveReview = (reportId, reviewData) => {
    const updatedAppointments = doctors.map((doctor) =>
      doctor.id === reportId
        ? { ...doctor, reviewData }
        : doctor
    );

    setDoctors(updatedAppointments);
    setFilteredDoctors((prev) =>
      prev.map((doctor) =>
        doctor.id === reportId
          ? { ...doctor, reviewData }
          : doctor
      )
    );

    localStorage.setItem(
      'appointments',
      JSON.stringify(updatedAppointments)
    );
  };

  const selectedDoctor = doctors.find(
    (doctor) => doctor.id === selectedReportId
  );

  return (
    <main className="appointments-page">
      <section className="container">
        <div className="appointments-heading">
          <span>STAYHEALTHY SERVICES</span>
          <h1>Find Your Doctor</h1>
          <p>Search for healthcare professionals and book your appointment.</p>
        </div>

        <FindDoctorSearch
          doctors={doctors}
          onSearch={handleSearch}
        />

        <div className="doctor-list">
          <h2>Available Doctors</h2>

          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                appointments={doctors}
                onCancel={handleCancel}
                onGiveReview={setSelectedReportId}
              />
            ))
          ) : (
            <p className="empty-results">No doctors found.</p>
          )}
        </div>

        <AppointmentForm onSubmit={handleBooking} />

        <Popup
          isOpen={selectedReportId !== null}
          onClose={() => setSelectedReportId(null)}
        >
          {selectedDoctor && (
            <GiveReviews
              reportId={selectedDoctor.id}
              onSubmit={handleGiveReview}
              onClose={() => setSelectedReportId(null)}
            />
          )}
        </Popup>
      </section>
    </main>
  );
}

export default Appointments;
