import { useEffect, useState } from 'react'
import type { Empleado } from '../interfaces/Empleado';
import { NumericFormat } from 'react-number-format';
import { obtenerEmpleados } from '../servicios/empleadoService';
import { departamentosLegibles } from '../constantes/Departamento';
import { Link } from 'react-router';

export default function ListadoEmpleados() {

    const [empleados, setEmpleados] = useState<Empleado[]>([]);

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        const resultado = await obtenerEmpleados();
        console.log("Resultado de cargar empleados");
        console.log(resultado.data);
        setEmpleados(resultado.data);
    }

    return (
        <div className="container">
            <div className="container text-center" style={{ margin: '30px' }}>
                <h3>Sistema de Recursos Humanos</h3>
            </div>

            <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Empleado</th>
                        <th scope="col">Departamento</th>
                        <th scope="col">Sueldo</th>
                        <th scope="col" className="text-center"></th>
                    </tr>
                </thead>
                <tbody>
                    {
                    //Iterando sobre el arreglo de empleados
                    empleados.map((empleado) => (
                        <tr key={empleado.idEmpleado}>
                            <th scope="row">{empleado.idEmpleado}</th>
                            <td>{empleado.nombreEmpleado}</td>
                            <td>{empleado.departamentoEmpleado? departamentosLegibles[empleado.departamentoEmpleado]: "Sin Asignar"}</td>
                            <td><NumericFormat value={empleado.sueldo}
                                displayType={'text'}
                                thousandSeparator="," prefix={'$'}
                                decimalScale={2} fixedDecimalScale/>
                            </td>
                            <td className="text-center"> 
                                <div>
                                    <Link to={`/editar/${empleado.idEmpleado}`} className="btn btn-warning btn-sm me-3">Editar</Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}