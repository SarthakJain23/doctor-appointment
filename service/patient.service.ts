import { PatientNotFoundError } from "../error/patient-not-found.error";
import { Patient } from "../model/patient.model";
import { PatientRepository } from "../repository/patient.repository";

export class PatientService {
  private readonly patientRepository: PatientRepository;

  constructor(patientRepository: PatientRepository) {
    this.patientRepository = patientRepository;
  }

  public register(name: string) {
    const patient = new Patient(name);
    this.patientRepository.save(patient);
    return patient;
  }

  public findById(id: string) {
    const patient = this.patientRepository.findById(id);
    if (!patient) {
      throw new PatientNotFoundError();
    }
    return patient;
  }
}
