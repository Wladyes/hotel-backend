import "reflect-metadata";
import express from "express";
import cors from "cors";
import { DataSource } from "typeorm";

// Importar entidades
import { Hotel } from "./entities/Hotel";
import { Habitacion } from "./entities/Habitacion";
import { Huesped } from "./entities/Huesped";
import { Reserva } from "./entities/Reserva";

// Importar servicios
import { HotelService } from "./services/HotelService";
import { HabitacionService } from "./services/HabitacionService";
import { HuespedService } from "./services/HuespedService";
import { ReservaService } from "./services/ReservaService";

// Importar rutas
import hotelRoutes, { initHotelRoutes } from "./routes/hotelRoutes";
import habitacionRoutes, { initHabitacionRoutes, getHabitacionesByHotel } from "./routes/habitacionRoutes";
import huespedRoutes, { initHuespedRoutes } from "./routes/huespedRoutes";
import reservaRoutes, { initReservaRoutes } from "./routes/reservaRoutes";

// Configuración de la base de datos
const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "1977",
  database: process.env.DB_NAME || "hotel_db",
  entities: [Hotel, Habitacion, Huesped, Reserva],
  synchronize: true,
  logging: false,
});

// Crear aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Función para esperar un tiempo
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Función para conectar con reintentos
const connectWithRetry = async (retries: number = 10, delay: number = 5000): Promise<void> => {
  for (let i = 1; i <= retries; i++) {
    try {
      console.log(`��� Intento ${i}/${retries} de conexión a la base de datos...`);
      await AppDataSource.initialize();
      console.log("✅ Base de datos conectada correctamente");
      return;
    } catch (error) {
      console.log(`⏳ Error en intento ${i}/${retries}. Esperando ${delay/1000} segundos...`);
      if (i === retries) {
        throw error;
      }
      await sleep(delay);
    }
  }
};

// Función para inicializar la aplicación
const initializeApp = async () => {
  try {
    // Conectar a la base de datos con reintentos
    await connectWithRetry(10, 5000);

    // Obtener repositorios
    const hotelRepository = AppDataSource.getRepository(Hotel);
    const habitacionRepository = AppDataSource.getRepository(Habitacion);
    const huespedRepository = AppDataSource.getRepository(Huesped);
    const reservaRepository = AppDataSource.getRepository(Reserva);

    // Crear servicios con inyección de dependencias
    const hotelService = new HotelService(hotelRepository);
    const habitacionService = new HabitacionService(habitacionRepository);
    const huespedService = new HuespedService(huespedRepository);
    const reservaService = new ReservaService(reservaRepository, habitacionRepository);

    // Inicializar rutas con servicios
    initHotelRoutes(hotelService);
    initHabitacionRoutes(habitacionService);
    initHuespedRoutes(huespedService);
    initReservaRoutes(reservaService);

    // Configurar rutas
    app.use("/hoteles", hotelRoutes);
    app.use("/habitaciones", habitacionRoutes);
    app.use("/huespedes", huespedRoutes);
    app.use("/reservas", reservaRoutes);

    // Ruta especial: habitaciones de un hotel
    app.get("/hoteles/:id/habitaciones", getHabitacionesByHotel);

    // Ruta de health check
    app.get("/health", (req, res) => {
      res.status(200).json({ status: "OK", message: "Servidor funcionando correctamente" });
    });

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`��� Servidor corriendo en puerto ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Error al inicializar la aplicación:", error);
    process.exit(1);
  }
};

// Iniciar la aplicación
initializeApp();
