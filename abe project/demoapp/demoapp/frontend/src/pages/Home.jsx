import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Home</h1>
<h1>TO login</h1>
      <Link to="/login">Login</Link>
      <br />
      <br />
<h1>to ADD</h1>
      <Link to="/add-employee">Add Employee</Link>
    </div>
  );
}

export default Home;
