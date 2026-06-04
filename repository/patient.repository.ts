import { Patient } from "../model/patient.model";

export class PatientRepository {
  private readonly patientMap: Map<string, Patient>;

  constructor() {
    this.patientMap = new Map<string, Patient>();
  }

  public save(patient: Patient) {
    this.patientMap.set(patient.getId(), patient);
  }

  public findById(id: string) {
    return this.patientMap.get(id) ?? null;
  }
}
