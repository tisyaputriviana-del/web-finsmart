import React from 'react';
import BottomNav from '../../component/Layout/BottomNav';
import { useUser } from "../../context/UserContext";
import "./Profile.module.css"; // ✅ Sesuaikan nama file CSS kamu

const ProfilePhone = () => {
  const { user, setUser } = useUser();

  const handleEditMobile = async () => {
    const newName = prompt("Nama baru:", user?.name);
    if (!newName) return;
    try {
      const response = await fetch('http://localhost/finsmart-api/edit_profile.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: user.id, full_name: newName, phone: user.phone || "" })
      });
      const data = await response.json();
      if (data.status === "success") {
        setUser({ ...user, name: newName });
        alert("Profil diperbarui!");
      }
    } catch (e) { console.log(e); }
  };

  return (
    <div className="profile-container-phone">
      <header className="mobile-header">
        <img src="/logo.png" alt="FinSmart" />
        <button className="logout-text">Keluar</button>
      </header>

      <div className="mobile-content">
        <h2>Profile</h2>
        <div className="user-card-mobile">
          <div className="avatar-circle">
            {user?.name ? user.name.substring(0, 2).toUpperCase() : 'U'}
          </div>
          <h3>{user?.name || 'Pengguna'}</h3>
          {/* ✅ Tambahkan onClick */}
          <button onClick={handleEditMobile} className="btn-edit-mobile">
            Edit Profile
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default ProfilePhone;