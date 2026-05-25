import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

function Dashboard() {

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div>
      <h2>🔒 Dashboard (Protected)</h2>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;