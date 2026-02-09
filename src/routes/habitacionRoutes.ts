import { Router, Request, Response } from "express";
import { HabitacionService } from "../services/HabitacionService";
import { CreateHabitacionDTO } from "../dtos/HabitacionDTO";

const router = Router();
let habitacionService: HabitacionService;

export const initHabitacionRoutes = (service: HabitacionService) => {
  habitacionService = service;
};

// GET /habitaciones - Listar todas las habitaciones
router.get("/", async (req: Request, res: Response) => {
  try {
    const habitaciones = await habitacionService.findAll();
    res.status(200).json(habitaciones);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener habitaciones", error });
  }
});

// GET /habitaciones/:id - Obtener una habitación por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const habitacion = await habitacionService.findById(id);

    if (!habitacion) {
      return res.status(404).json({ message: "Habitación no encontrada" });
    }

    res.status(200).json(habitacion);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener habitación", error });
  }
});

// POST /habitaciones - Crear una habitación
router.post("/", async (req: Request, res: Response) => {
  try {
    const data: CreateHabitacionDTO = req.body;
    const habitacion = await habitacionService.create(data);
    res.status(201).json(habitacion);
  } catch (error) {
    res.status(500).json({ message: "Error al crear habitación", error });
  }
});

// GET /hoteles/:hotelId/habitaciones - Listar habitaciones de un hotel
export const getHabitacionesByHotel = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const habitaciones = await habitacionService.findByHotelId(id);
    res.status(200).json(habitaciones);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener habitaciones del hotel", error });
  }
};

export default router;
