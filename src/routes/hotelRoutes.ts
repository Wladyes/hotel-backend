import { Router, Request, Response } from "express";
import { HotelService } from "../services/HotelService";
import { CreateHotelDTO } from "../dtos/HotelDTO";

const router = Router();
let hotelService: HotelService;

export const initHotelRoutes = (service: HotelService) => {
  hotelService = service;
};

// GET /hoteles - Listar todos los hoteles
router.get("/", async (req: Request, res: Response) => {
  try {
    const hoteles = await hotelService.findAll();
    res.status(200).json(hoteles);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener hoteles", error });
  }
});

// GET /hoteles/:id - Obtener un hotel por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const hotel = await hotelService.findById(id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel no encontrado" });
    }

    res.status(200).json(hotel);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener hotel", error });
  }
});

// POST /hoteles - Crear un hotel
router.post("/", async (req: Request, res: Response) => {
  try {
    const data: CreateHotelDTO = req.body;
    const hotel = await hotelService.create(data);
    res.status(201).json(hotel);
  } catch (error) {
    res.status(500).json({ message: "Error al crear hotel", error });
  }
});

export default router;
