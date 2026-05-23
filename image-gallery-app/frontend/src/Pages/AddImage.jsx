import React, { useState } from "react";

function AddImage() {
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState("");

  const handleAdd = async () =>
  {
    const handleAdd = async () => {
      const newImage = { name, imageUrl };

      await fetch("http://localhost:3001/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newImage),
      });

      alert("Image added!");
      setName("");
      setImageUrl("");
    };

    if (!name || !imageUrl) return alert("Fill all fields!");

    try {
      const res = await fetch("http://localhost:3001/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, imageUrl }),
      });

      if (res.ok) {
        setMessage("Image saved successfully!");
        setName("");
        setImageUrl("");
      } else {
        throw new Error("Failed to save.");
      }
    } catch (err) {
      setMessage("Network error");
      console.log(err);
    }
  };

  return (
    <div className="add-page">
      <h2>Add New Image</h2>

      <input
        type="text"
        placeholder="Image Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button onClick={handleAdd}>Save</button>

      <p>{message}</p>
    </div>
  );
}

export default AddImage;
