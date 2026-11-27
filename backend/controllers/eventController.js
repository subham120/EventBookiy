import Event from "../models/Event.js";

export const getEvents = async (req, res) =>
  res.json(await Event.find().populate("organizer", "name"));

export const getEvent = async (req, res) =>
  res.json(await Event.findById(req.params.id).populate("organizer", "name"));

export const createEvent = async (req, res) =>
  res
    .status(201)
    .json(await Event.create({ ...req.body, organizer: req.user.id }));

export const updateEvent = async (req, res) =>
  res.json(
    await Event.findOneAndUpdate(
      { 
        _id: req.params.id,
        organizer: req.user.id
      },
      req.body,
      { 
        new: true
      },
    ),
  );

export const deleteEvent = async (req, res) =>
  res.json(
    await Event.findOneAndDelete({
      _id: req.params.id,
      organizer: req.user.id,
    }),
  );