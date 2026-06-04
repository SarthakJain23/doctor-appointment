import { DoctorSlot } from "../model/doctor-slot.model";
import { SlotRankingStrategy } from "./slot-ranking.strategy";

export class StartTimeRankStrategy implements SlotRankingStrategy {
  rank(slots: DoctorSlot[]): DoctorSlot[] {
    return slots.sort((slotA, slotB) => {
      const startTimeA = slotA.getSlot();
      const startTimeB = slotB.getSlot();
      return startTimeA.localeCompare(startTimeB);
    });
  }
}
