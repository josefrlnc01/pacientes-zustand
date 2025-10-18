import { useForm } from 'react-hook-form'
import Error from './Error'

import type {DraftPatient } from '../types'
import { usePatientStore } from '../store/store'
import { useEffect } from 'react'
export default function PatientsForm() {
    const {addPatient } = usePatientStore()
    const updatePatient = usePatientStore(state => state.updatePatient)
    const activeId = usePatientStore(state => state.activeId)
    const patients = usePatientStore(state => state.patients)
    const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm<DraftPatient>()

    useEffect(()=> {
        if(activeId){
            const activePatient = patients.filter(patient => patient.id === activeId)[0];
            setValue('name', activePatient.name);
            setValue('caretaker', activePatient.caretaker);
            setValue('date', activePatient.date);
            setValue('email', activePatient.email);
            setValue('symptoms', activePatient.symptoms);
        }
    },[activeId])

    const registerPatient = (data : DraftPatient) => {
        
        if(activeId){
            updatePatient(data)
        }
        else{
            addPatient(data)
        }
        reset()
    }

    return (
        <div className="w-full">
            <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900">
                    {activeId ? 'Editar Paciente' : 'Nuevo Paciente'}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    {activeId 
                        ? 'Actualiza la información del paciente'
                        : 'Completa el formulario para agregar un nuevo paciente'}
                </p>
            </div>

            <form
                className="space-y-6"
                noValidate
                onSubmit={handleSubmit(registerPatient)}
            >
                <div className="space-y-1">
                    <label 
                        htmlFor="name" 
                        className="block text-sm font-medium text-gray-700"
                    >
                        Nombre del Paciente
                    </label>
                    <div className="mt-1">
                        <input
                            id="name"
                            type="text"
                            className={`block w-full px-4 py-3 rounded-md border ${
                                errors.name ? 'border-red-300' : 'border-gray-300'
                            } shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition duration-150`}
                            placeholder="Ej: Max"
                            {...register('name', {
                                required: 'El nombre es obligatorio',
                                maxLength: {
                                    value: 50,
                                    message: 'El nombre no puede exceder los 50 caracteres'
                                }
                            })}
                        />
                    </div>
                    {errors.name && <Error>{errors.name.message?.toString()}</Error>}
                </div>

                <div className="space-y-1">
                    <label 
                        htmlFor="caretaker" 
                        className="block text-sm font-medium text-gray-700"
                    >
                        Propietario
                    </label>
                    <div className="mt-1">
                        <input
                            id="caretaker"
                            type="text"
                            className={`block w-full px-4 py-3 rounded-md border ${
                                errors.caretaker ? 'border-red-300' : 'border-gray-300'
                            } shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition duration-150`}
                            placeholder="Ej: Juan"
                            {...register('caretaker', {
                                required: 'El campo no puede estar vacío',
                            })}
                        />
                    </div>
                    {errors.caretaker && <Error>{errors.caretaker.message?.toString()}</Error>}
                   
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="text-sm uppercase font-bold">
                        Email
                    </label>
                    <input
                        id="email"
                        className="w-full p-3  border border-gray-100"
                        type="email"
                        placeholder="Email de Registro"
                        {...register("email", {
  required: "El campo de email es obligatorio",
  pattern: {
    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: 'Email No Válido'
  }
})} 
                    />
                    {errors.email && (
                        <Error>{errors.email.message?.toString()}</Error>
                    )}
                    {errors.email?.type === 'pattern' && (
                        <Error>{errors.email.message?.toString()}</Error>
                    )}
                </div>

                <div className="mb-5">
                    <label htmlFor="date" className="text-sm uppercase font-bold">
                        Fecha Alta
                    </label>
                    <input
                        id="date"
                        className="w-full p-3  border border-gray-100"
                        type="date"
                         {...register('date', {
                            required : 'El campo de fecha no puede estar vacío'
                         })}
                    />
                    {errors.date && (
                        <Error>{errors.date.message?.toString()}</Error>
                    )}
                </div>

                <div className="mb-5">
                    <label htmlFor="symptoms" className="text-sm uppercase font-bold">
                        Síntomas
                    </label>
                    <textarea
                        id="symptoms"
                        className="w-full p-3  border border-gray-100"
                        placeholder="Síntomas del paciente"
                       {...register('symptoms',{
                        required : 'El campo de sintomas no puede estar vacío'
                       })}
                    ></textarea>
                    {errors.symptoms && (
                        <Error>{errors.symptoms.message?.toString()}</Error>
                    )}
                </div>

                <input
                    type="submit"
                    className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                    value='Guardar Paciente'
                />
            </form>
        </div>
    )
}