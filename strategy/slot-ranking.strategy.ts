import { DoctorSlot } from "../model/doctor-slot.model";

export interface SlotRankingStrategy {
  rank(slots: DoctorSlot[]): DoctorSlot[];
}
