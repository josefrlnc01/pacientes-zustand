import { usePatientStore } from "../store/store"
import type { Patient } from "../types"
import PatientDetailItem from "./PatientDetailItem"
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

type PatientDetailsProps = {
    patient: Patient
}

export default function PatientDetails({ patient }: PatientDetailsProps) {
    const deletePatient = usePatientStore((state) => state.deletePatient)
    const getPatient = usePatientStore((state) => state.getPatientById)

    const formattedDate = format(new Date(patient.date), "d 'de' MMMM 'de' yyyy", { locale: es })

    return (
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
            <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">{patient.name}</h3>
                        <p className="text-sm text-gray-500">ID: {patient.id}</p>
                    </div>
                    <div className="flex space-x-2">
                        <button
                            type="button"
                            onClick={() => getPatient(patient.id)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors duration-200"
                            aria-label="Editar paciente"
                        >
                            <PencilIcon className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                if (window.confirm('¿Estás seguro de eliminar este paciente?')) {
                                    deletePatient(patient.id)
                                }
                            }}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors duration-200"
                            aria-label="Eliminar paciente"
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <PatientDetailItem
                        label="Dueño"
                        data={patient.caretaker}
                        icon="user"
                    />
                    <PatientDetailItem
                        label="Email"
                        data={patient.email}
                        icon="email"
                    />
                    <PatientDetailItem
                        label="Fecha de alta"
                        data={formattedDate}
                        icon="calendar"
                    />
                </div>

                <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                        Síntomas
                    </h4>
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-gray-700">{patient.symptoms}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
