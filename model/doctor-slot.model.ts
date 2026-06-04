import { Doctor } from "./doctor.model";

export class DoctorSlot {
  private readonly doctor: Doctor;
  private readonly slot: string;

  constructor(doctor: Doctor, slot: string) {
    this.doctor = doctor;
    this.slot = slot;
  }

  getDoctor(): Doctor {
    return this.doctor;
  }

  getSlot(): string {
    return this.slot;
  }
}
