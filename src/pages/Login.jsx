import { useNavigate } from "react-router-dom";
import { login } from "../utils/auth";

function Login() {

  const navigate = useNavigate();

  function handleLogin() {

    // pretend backend returned JWT
    const fakeJWT = "abc123.jwt.token";

    login(fakeJWT);

    navigate("/dashboard");
  }

  return (
    <div>
      <h2>Login Page</h2>

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;