//import the express module
const express = require("express");
//import  mysql module
const mysql = require("mysql2");

const cors = require("cors");

//create an express application
const app = express();
app.use(cors()); 
//define database connection parameters
const dbConfig = {
  connectionLimit: 10,
  host: "localhost",
  user: "demoapp",
  password: "demoapp",
  database: "demoapp",
};
//create a connection pool
const connection = mysql.createPool(dbConfig);
// post request body parser middleware
app.use(express.json());

// post handler
app.post("/add-employee", (req, res) => {
  const { first_name, last_name, email, password } = req.body;
  const sql =
    "INSERT INTO `employee-test` (first_name, last_name, email, password) VALUES (?, ?, ?, ?)";

  connection.query(
    sql,
    [first_name, last_name, email, password],
    (err, results) => {
      if (err)
        return res.status(500).json({ status: "error", message: err.message });
      console.log("Data inserted successfully:", results);

      res
        .status(200)
        .json({ status: "success", message: "Employee added successfully!" });
    },
  );
});

//write sql for login router an employe with email and password provided by user and compare it with teh database
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // 1. Validate input
  if (!email || !password) {
    return res
      .status(400)
      .json({ status: "error", message: "Email and password are required" });
  }

  // 2. Use parameterized query (prevents SQL injection)
  const sql = "SELECT * FROM `employee-test` WHERE email = ? AND password = ?";

  connection.query(sql, [email, password], (err, results) => {
    if (err)
      return res.status(500).json({ status: "error", message: err.message });

    // 3. Check if user exists
    if (results.length === 0) {
      return res
        .status(401)
        .json({ status: "fail", message: "Invalid email or password" });
    }

    // 4. Success
    const user = results[0];
    delete user.password; // optional: don’t send password back
    res
      .status(200)
      .json({ status: "success", message: "Login successful!", user });
  });
});

//create simpler get requst  handler to send a response back to the client
app.get("/", (req, res) => {
  res.send("testing work!");
});
//define a port number
const PORT = 4000;
//setup the application to listen on the defined port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
