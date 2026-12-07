import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";


function Profile() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [editing, setEditing] = useState(false);

    const [name, setName] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/profile");

                setProfile(response.data.profile);
                setName(response.data.profile.name);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await api.put("/profile", {
                name
            });

            setProfile(response.data.profile);
            setEditing(false);
            setMessage("Profile updated successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Profile update failed"
            );
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match");
            return;
        }

        try {
            await api.put("/profile/password", {
                currentPassword,
                newPassword
            });

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

            setMessage("Password changed successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Password change failed"
            );
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (loading) {
        return <div className="profile-page">Loading profile...</div>;
    }

    if (!profile) {
        return (
            <div className="profile-page">
                <p className="profile-message profile-error">
                    {error || "Profile not found"}
                </p>
            </div>
        );
    }

    const initials = profile.name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="profile-page">

            <div className="profile-header">
                <h1>My Profile</h1>
                <p>Manage your personal information and account settings.</p>
            </div>

            {message && (
                <p className="profile-message profile-success">
                    {message}
                </p>
            )}

            {error && (
                <p className="profile-message profile-error">
                    {error}
                </p>
            )}

            <div className="profile-grid">

                <section className="profile-card profile-main-card">

                    <div className="profile-user">
                        <div className="profile-avatar">
                            {initials}
                        </div>

                        <div>
                            <h2>{profile.name}</h2>
                            <p>{profile.email}</p>
                        </div>
                    </div>

                    <h3>Personal Information</h3>

                    <div className="profile-details">

                        <div className="profile-detail">
                            <span>Full Name</span>
                            <strong>{profile.name}</strong>
                        </div>

                        <div className="profile-detail">
                            <span>Email Address</span>
                            <strong>{profile.email}</strong>
                        </div>

                        <div className="profile-detail">
                            <span>Account ID</span>
                            <strong>{profile.user_id}</strong>
                        </div>

                    </div>

                    <div className="profile-actions">
                        <button
                            className="profile-btn profile-btn-primary"
                            onClick={() => {
                                setName(profile.name);
                                setEditing(!editing);
                            }}
                        >
                            {editing ? "Cancel" : "Edit Profile"}
                        </button>
                    </div>

                    {editing && (
                        <form
                            className="profile-form"
                            onSubmit={handleUpdateProfile}
                        >
                            <h3>Edit Profile</h3>

                            <label>Full Name</label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />

                            <button
                                type="submit"
                                className="profile-btn profile-btn-primary"
                            >
                                Save Changes
                            </button>
                        </form>
                    )}

                </section>

                <section className="profile-card">

                    <h3>Change Password</h3>

                    <form
                        className="profile-form"
                        onSubmit={handleChangePassword}
                    >
                        <label>Current Password</label>

                        <input
                            type="password"
                            placeholder="Enter current password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />

                        <label>New Password</label>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            minLength={8}
                            required
                        />

                        <label>Confirm New Password</label>

                        <input
                            type="password"
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />

                        <button
                            type="submit"
                            className="profile-btn profile-btn-primary"
                        >
                            Change Password
                        </button>
                    </form>

                </section>

                <section className="profile-card">

                    <h3>Account Actions</h3>

                    <p>Sign out of your CareerTrack account.</p>

                    <button
                        className="profile-btn profile-btn-danger"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </section>

            </div>

        </div>
    );
}

export default Profile;
