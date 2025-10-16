import clientModel from "../models/client.js";
import { createError } from "../utils/error.js";

// Add a new client
export const addClient = async (req, res, next) => {
  try {
    const { name, email, phone, company } = req.body;

    // Validation
    if (!name || !email || !phone) {
      return next(createError(400, "Name, email, and phone are required"));
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return next(createError(400, "Invalid email format"));
    }

    // Check if client already exists
    const existingClient = await clientModel.findOne({ email: email.toLowerCase() });
    if (existingClient) {
      return next(createError(400, "Client with this email already exists"));
    }

    // Create new client
    const newClient = new clientModel({
      name,
      email: email.toLowerCase(),
      phone,
      company: company || "",
    });

    await newClient.save();

    res.status(201).json({
      success: true,
      message: "Client added successfully",
      client: newClient,
    });
  } catch (err) {
    next(err);
  }
};

// Update client



export const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company } = req.body;
    
    console.log("Updating client:", id, req.body); // Debug log
    
    const updatedClient = await clientModel.findByIdAndUpdate(
      id,
      { name, email, phone, company },
      { new: true }
    );
    
    if (!updatedClient) {
      return res.status(404).json({
        success: false,
        message: "Client not found"
      });
    }
    
    console.log("Client updated:", updatedClient); // Debug log
    
    res.status(200).json({
      success: true,
      message: "Client updated successfully",
      client: updatedClient
    });
  } catch (err) {
    console.error("Error updating client:", err); // Debug log
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

export const getClients = async (req, res) => {
  try {
    console.log("Fetching all clients"); // Debug log
    
    const clients = await clientModel.find().sort({ createdAt: -1 });
    
    console.log("Found clients:", clients.length); // Debug log
    
    res.status(200).json({
      success: true,
      count: clients.length,
      clients
    });
  } catch (err) {
    console.error("Error fetching clients:", err); // Debug log
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};