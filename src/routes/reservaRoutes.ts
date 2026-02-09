import { Router, Request, Response } from "express";
import { ReservaService } from "../services/ReservaService";
import { CreateReservaDTO } from "../dtos/ReservaDTO";

const router = Router();
let reservaService: ReservaService;

export const initReservaRoutes = (service: ReservaService) => {
  reservaService = service;
};

// GET /reservas - Listar todas las reservas
router.get("/", async (req: Request, res: Response) => {
  try {
    const reservas = await reservaService.findAll();
    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener reservas", error });
  }
});

// GET /reservas/:id - Obtener una reserva por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const reserva = await reservaService.findById(id);

    if (!reserva) {
      return res.status(404).json({ message: "Reserva no encontrada" });
    }

    res.status(200).json(reserva);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener reserva", error });
  }
});

// POST /reservas - Crear una reserva
router.post("/", async (req: Request, res: Response) => {
  try {
    const data: CreateReservaDTO = req.body;
    const reserva = await reservaService.create(data);
    res.status(201).json(reserva);
  } catch (error) {
    res.status(500).json({ message: "Error al crear reserva", error });
  }
});

// PUT /reservas/:id/cancelar - Cancelar una reserva
router.put("/:id/cancelar", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const reserva = await reservaService.cancelar(id);

    if (!reserva) {
      return res.status(404).json({ message: "Reserva no encontrada" });
    }

    res.status(200).json(reserva);
  } catch (error) {
    res.status(500).json({ message: "Error al cancelar reserva", error });
  }
});

export default router;
