import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Submit inquiry from contact form
  app.post("/api/inquiries", async (req, res) => {
    try {
      console.log("Received inquiry:", req.body);
      const data = insertInquirySchema.parse(req.body);
      console.log("Parsed data:", data);
      const inquiry = await storage.createInquiry(data);
      console.log("Created inquiry:", inquiry);
      res.status(201).json(inquiry);
    } catch (error) {
      if (error instanceof ZodError) {
        console.error("Validation error:", fromZodError(error).message);
        res.status(400).json({ error: fromZodError(error).message });
      } else {
        console.error("Error creating inquiry:", error);
        res.status(500).json({ error: "Failed to submit inquiry" });
      }
    }
  });

  // Get all inquiries (for admin purposes)
  app.get("/api/inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getInquiries();
      res.json(inquiries);
    } catch (error) {
      console.error("Error fetching inquiries:", error);
      res.status(500).json({ error: "Failed to fetch inquiries" });
    }
  });

  return httpServer;
}
