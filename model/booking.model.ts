export class Booking {
  private readonly id: string;
  private readonly patientId: string;
  private readonly doctorId: string;
  private readonly slot: string;

  constructor(patientId: string, doctorId: string, slot: string) {
    this.id = "B" + crypto.randomUUID();
    this.patientId = patientId;
    this.doctorId = doctorId;
    this.slot = slot;
  }

  public getId() {
    return this.id;
  }

  public getDoctorId() {
    return this.doctorId;
  }

  public getPatientId() {
    return this.patientId;
  }

  public getSlot() {
    return this.slot;
  }
}
