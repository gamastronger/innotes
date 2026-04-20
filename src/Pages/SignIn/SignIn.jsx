import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../store/authSlice";
import { getUsers } from "../../services/api";
import "./SignIn.css";

function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const fakePasswords = {
    Bret: "111",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Username dan password wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const users = await getUsers();

      const foundUser = users.find(
        (user) => user.username === username
      );

      if (!foundUser) {
        alert("Username tidak ditemukan");
        return;
      }

      if (fakePasswords[username] !== password) {
        alert("Password salah");
        return;
      }

      dispatch(login(foundUser));

      alert("Login berhasil!");
      navigate("/");

    } catch (error) {
      console.error(error);
      alert("Terjadi error saat login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-wrapper">
      <div className="signin-card">
        <h1>Sign In</h1>

        <form onSubmit={handleSubmit} className="signin-form">
          <input
            type="text"
            className="signin-input"
            placeholder="Username (contoh: Bret)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="signin-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="signin-button"
            disabled={loading}
          >
            {loading ? "Loading..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
