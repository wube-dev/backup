import React, { useState } from "react";

function AddEmployee() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:4000/add-employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Employee added successfully!");
        setForm({ first_name: "", last_name: "", email: "", password: "" });
      } else {
        setMessage(data.message || "Failed to add employee");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="emp">
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        {["first_name", "last_name", "email", "password"].map((field) => (
          <div key={field} style={{ marginBottom: "12px" }}>
            <label htmlFor={field}>
              {field.replace("_", " ").toUpperCase()}:
            </label>
            <input
              type={field === "password" ? "password" : "text"}
              id={field}
              name={field}
              placeholder={field.replace("_", " ")}
              value={form[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddEmployee;
