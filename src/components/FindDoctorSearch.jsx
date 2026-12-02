
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

function FindDoctorSearch({ doctors, onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    onSearch({ searchTerm, specialty });

    navigate(
      `/appointments?specialty=${encodeURIComponent(specialty)}&search=${encodeURIComponent(searchTerm)}`
    );
  };

  return (
    <form className="doctor-search" onSubmit={handleSearch}>
      <div className="search-input">
        <Search size={19} />
        <input
          type="search"
          placeholder="Search doctor by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <select
        value={specialty}
        onChange={(e) => setSpecialty(e.target.value)}
      >
        <option value="All">All Specialties</option>
        {[...new Set(doctors.map((doctor) => doctor.specialty))].map(
          (item) => (
            <option key={item} value={item}>
              {item}
            </option>
          )
        )}
      </select>

      <button type="submit" className="primary-btn">
        Search Doctors
      </button>
    </form>
  );
}

export default FindDoctorSearch;
