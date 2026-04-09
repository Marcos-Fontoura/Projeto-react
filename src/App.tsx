import "./App.css";

import { CiUser } from "react-icons/ci";
import { FaLock } from "react-icons/fa";

function App() {
  return (
    <div className="container_home">
      <div className="container_esquerda">
        <h2>Welcome back</h2>
        <p>You can sign in to acess with your existing account.</p>
      </div>

      <div className="container_direita">
        <h1>Sign In</h1>

        <div className="container_input">
          <CiUser color="#ccc" size={20} />
          <input placeholder="User or Email" />
        </div>

        <div className="container_input">
          <FaLock color="#ccc" size={20} />
          <input placeholder="Password" />
        </div>
      </div>
    </div>
  );
}

export default App;
