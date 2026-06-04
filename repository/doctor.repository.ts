import { Specialization } from "../enum/specialization.enum";
import { Doctor } from "../model/doctor.model";

export class DoctorRepository {
  private readonly doctorMap: Map<String, Doctor>;

  constructor() {
    this.doctorMap = new Map<String, Doctor>();
  }

  public save(doctor: Doctor) {
    this.doctorMap.set(doctor.getId(), doctor);
  }

  public findById(id: string) {
    return this.doctorMap.get(id) ?? null;
  }

  public findBySpecialization(specialization: Specialization) {
    const doctors: Doctor[] = [];
    for (const doctor of this.doctorMap.values()) {
      if (doctor.getSpecialization() === specialization) {
        doctors.push(doctor);
      }
    }
    return doctors;
  }
}
