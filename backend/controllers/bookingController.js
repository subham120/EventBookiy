import Booking from "../models/Booking.js";
import Event from "../models/Event.js";

export const createBooking = async (req, res) => {
  const event = await Event.findById(req.body.eventId);
  if (!event) return res.status(404).json({ message: "Not found" });
  res.status(201).json(
    await Booking.create({
      user: req.user.id,
      event: event._id,
      quantity: req.body.quantity,
      totalAmount: event.price * req.body.quantity,
      paymentStatus: "paid",
    }),
  );
};

export const getMyBookings = async (req, res) => {
  res.json(await Booking.find({ user: req.user.id }).populate("event"));
};