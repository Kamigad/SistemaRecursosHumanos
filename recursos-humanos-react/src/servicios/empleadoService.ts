import axios from "axios";
import type { Empleado } from "../interfaces/Empleado";

const urlBase = "http://localhost:8080/api/empleados/";

export const obtenerEmpleados = () => axios.get<Empleado[]>(urlBase);
export const agregarEmpleado = (empleado: Empleado) => axios.post<Empleado>(urlBase, empleado);
export const obtenerEmpleado = (id: number) => axios.get<Empleado>(`${urlBase}${id}`);