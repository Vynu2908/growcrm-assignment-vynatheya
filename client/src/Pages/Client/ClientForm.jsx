// src/Pages/Client/ClientForm.jsx
import React, { useState, useEffect } from "react";
import { TextField, Button } from "@mui/material";

const ClientForm = ({ onClose, initialData = {}, onSubmit }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    ...initialData,
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validate fields
  const validate = () => {
    const tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.phone) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      tempErrors.phone = "Phone number must be 10 digits";
    }
    if (!formData.company) tempErrors.company = "Company name is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  try {
    const res = await fetch("http://localhost:4000/api/v1/client/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      // Show backend error
      alert(data.message || "Error adding client");
      return;
    }

    alert(data.message || "Client added successfully!");
    onClose();
  } catch (err) {
    console.error(err);
    alert("Network or server error");
  }
};
  // Prefill form if editing
  useEffect(() => {
    setFormData({ ...formData, ...initialData });
  }, [initialData]);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField
        label="Client Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={!!errors.name}
        helperText={errors.name}
        fullWidth
      />
      <TextField
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={!!errors.email}
        helperText={errors.email}
        fullWidth
      />
      <TextField
        label="Phone Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        error={!!errors.phone}
        helperText={errors.phone}
        fullWidth
      />
      <TextField
        label="Company"
        name="company"
        value={formData.company}
        onChange={handleChange}
        error={!!errors.company}
        helperText={errors.company}
        fullWidth
      />

      <div className="flex justify-end gap-2 mt-4">
        <Button variant="outlined" color="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" color="primary">
          {initialData.id ? "Update Client" : "Add Client"}
        </Button>
      </div>
    </form>
  );
};

export default ClientForm;
