
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { success } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || '');

  const handleSave = async (e) => {
    e.preventDefault();
    success('Profile updated successfully (mock)');
  };

  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="section-title">My Profile</h1>

        <div className="profile-grid">
          <div className="profile-card card-static">
            <div className="avatar avatar-lg">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <h2 className="profile-name">{user?.name}</h2>
            <p className="profile-email">{user?.email}</p>
            <span className={`badge ${user?.role === 'admin' ? 'badge-primary' : 'badge-info'}`}>
              {user?.role === 'admin' ? 'Administrator' : 'Customer'}
            </span>
          </div>

          <div className="profile-form card-static">
            <h2>Edit Profile</h2>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <Input
                  type="email"
                  value={user?.email}
                  disabled
                />
              </div>
              <div className="form-group">
                <label className="form-label">Avatar URL</label>
                <Input
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                />
              </div>
              <Button type="submit" className="btn btn-primary">
                Save Changes
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
