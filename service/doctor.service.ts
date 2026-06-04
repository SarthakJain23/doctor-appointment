import { Specialization } from "../enum/specialization.enum";
import { DoctorNotFoundError } from "../error/doctor-not-found.error";
import { Doctor } from "../model/doctor.model";
import { DoctorRepository } from "../repository/doctor.repository";

export class DoctorService {
  private repo: DoctorRepository;

  constructor(repo: DoctorRepository) {
    this.repo = repo;
  }

  public register(
    name: string,
    specialization: Specialization,
    rating: number,
  ) {
    const doctor = new Doctor(name, specialization, rating);
    this.repo.save(doctor);
    return doctor;
  }

  public declareAvailability(doctorId: string, slots: string[]) {
    const doctor = this.repo.findById(doctorId);
    if (!doctor) {
      throw new DoctorNotFoundError();
    }
    for (const slot of slots) {
      doctor.setAvailability(slot, true);
    }
  }
}
