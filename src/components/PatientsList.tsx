import { usePatientStore } from "../store/store"
import PatientDetails from "./PatientDetails"
export default function PacientsList() {

  const patients = usePatientStore(state => state.patients)
  return (
    <div>
      {patients.length ? (
        <>
        <h2 className="font-blanc text-3xl"></h2>
        <p>Administra tus {''}

          <span>Pacientes y citas</span>
        </p>
        {patients.map(patient => (
          <PatientDetails
          key={patient.id}
          patient={patient}
          />
        ))}
        </>
      ) : (
        <>
        <h2>No hay pacientes</h2>
        <p>
          Comienza agregando nuevos pacientes {''}
          <span> y apareceran en este lugar</span>
        </p>
        </>
      )}
    </div>
    
  )
}
