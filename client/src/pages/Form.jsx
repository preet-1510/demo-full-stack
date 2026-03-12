import React, { useEffect, useState } from "react";
import axios from "axios";

const Form = ({ isEdit, userData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    if (isEdit && userData) {
      setFormData(userData);
    }
  }, [userData, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
console.log(userData.id);
    if (isEdit) {
      await axios.put(`http://localhost:5432/users/edit/${userData.id}`, formData);
    } else {
      await axios.post("http://localhost:5432/users", formData);
    }

    console.log(formData);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          placeholder="Enter name"
          required
          type="text"
          id="name"
          name="name"
          onChange={handleChange}
          value={formData.name}
        />
        <label htmlFor="email">Email</label>
        <input
          placeholder="email@example.com"
          required
          type="email"
          id="email"
          name="email"
          onChange={handleChange}
          value={formData.email}
        />
        <button type="Submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;
