
import { useState } from 'react';
import { UserRound, Mail, Phone, Pencil, Save, X } from 'lucide-react';
import { showNotification } from './Notification';

function ProfileCard() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: 'John Anderson',
    email: 'john@example.com',
    phone: '+1 555 123 4567',
    role: 'Patient'
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleChange = (e) => {
    setEditedProfile({
      ...editedProfile,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = () => {
    setEditedProfile(profile);
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    setProfile(editedProfile);
    setIsEditing(false);

    showNotification('Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  return (
    <section className="profile-section">
      <div className="profile-panel">
        <div className="profile-header">
          <div className="profile-avatar">
            <UserRound size={38} />
          </div>

          <div>
            <h2>{profile.name}</h2>
            <span className="profile-role">{profile.role}</span>
          </div>

          {!isEditing && (
            <button className="edit-profile-btn" onClick={handleEdit}>
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                name="name"
                value={editedProfile.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                name="email"
                type="email"
                value={editedProfile.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-phone">Phone Number</label>
              <input
                id="profile-phone"
                name="phone"
                type="tel"
                value={editedProfile.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-actions">
              <button type="submit" className="primary-btn">
                <Save size={16} /> Save Changes
              </button>

              <button
                type="button"
                className="cancel-edit-btn"
                onClick={handleCancel}
              >
                <X size={16} /> Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-details">
            <div className="profile-detail">
              <Mail size={19} />
              <div>
                <small>Email Address</small>
                <p>{profile.email}</p>
              </div>
            </div>

            <div className="profile-detail">
              <Phone size={19} />
              <div>
                <small>Phone Number</small>
                <p>{profile.phone}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProfileCard;
