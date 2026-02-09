import { Router, Request, Response } from "express";
import { HuespedService } from "../services/HuespedService";
import { CreateHuespedDTO } from "../dtos/HuespedDTO";

const router = Router();
let huespedService: HuespedService;

export const initHuespedRoutes = (service: HuespedService) => {
  huespedService = service;
};

// GET /huespedes - Listar todos los huéspedes
router.get("/", async (req: Request, res: Response) => {
  try {
    const huespedes = await huespedService.findAll();
    res.status(200).json(huespedes);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener huéspedes", error });
  }
});

// GET /huespedes/:id - Obtener un huésped por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const huesped = await huespedService.findById(id);

    if (!huesped) {
      return res.status(404).json({ message: "Huésped no encontrado" });
    }

    res.status(200).json(huesped);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener huésped", error });
  }
});

// POST /huespedes - Crear un huésped
router.post("/", async (req: Request, res: Response) => {
  try {
    const data: CreateHuespedDTO = req.body;
    const huesped = await huespedService.create(data);
    res.status(201).json(huesped);
  } catch (error) {
    res.status(500).json({ message: "Error al crear huésped", error });
  }
});

export default router;
