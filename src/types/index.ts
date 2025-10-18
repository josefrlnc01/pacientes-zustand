export type Patient = {
    id : string,
    name : string,
    caretaker : string,
    email : string,
    date : Date,
    symptoms : string,
    maxLength :number,
    pattern : object
}

export type DraftPatient = Omit<Patient, 'id'>