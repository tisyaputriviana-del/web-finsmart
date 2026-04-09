import React from 'react';
import BottomNav from '../../component/Layout/BottomNav';
import styles from './Profile.css';

const ProfilePhone = () => {
  return (
    <div className="profile-container-phone">
      <header className="mobile-header">
        <img src="/logo.png" alt="FinSmart" />
        <button className="logout-text">Keluar</button>
      </header>

      <div className="mobile-content">
        <h2>Profile</h2>
        <div className="user-card-mobile">
          <div className="avatar-circle">SJ</div>
          <h3>Sarah Jonhson</h3>
          <button className="btn-edit-mobile">Edit Profile</button>
        </div>
        
        {/* Stats dan Badges dalam satu kolom sesuai Screenshot */}
      </div>

      <BottomNav />
    </div>
  );
};

export default ProfilePhone;