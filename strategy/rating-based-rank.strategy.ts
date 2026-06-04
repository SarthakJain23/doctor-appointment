import { DoctorSlot } from "../model/doctor-slot.model";
import { SlotRankingStrategy } from "./slot-ranking.strategy";

export class RatingBasedRankStrategy implements SlotRankingStrategy {
  rank(slots: DoctorSlot[]): DoctorSlot[] {
    return slots.sort((slotA, slotB) => {
      const ratingA = slotA.getDoctor().getRating();
      const ratingB = slotB.getDoctor().getRating();
      return ratingB - ratingA;
    });
  }
}
