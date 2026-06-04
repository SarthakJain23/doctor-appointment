import { Specialization } from "../enum/specialization.enum";

export class Doctor {
  private readonly id: string;
  private readonly name: string;
  private readonly rating: number;
  private readonly specialization: Specialization;
  private readonly availability: Map<string, boolean>;

  constructor(name: string, specialization: Specialization, rating: number) {
    this.id = "D" + crypto.randomUUID();
    this.name = name;
    this.specialization = specialization;
    this.rating = rating;
    this.availability = new Map<string, boolean>();
  }

  public getId() {
    return this.id;
  }

  public getSpecialization() {
    return this.specialization;
  }

  public getAvailability() {
    return this.availability;
  }

  public setAvailability(slot: string, isAvailable: boolean) {
    this.availability.set(slot, isAvailable);
  }

  public getRating() {
    return this.rating;
  }
}
