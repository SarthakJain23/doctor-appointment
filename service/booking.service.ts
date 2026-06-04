import { Specialization } from "../enum/specialization.enum";
import { BookingNotFoundError } from "../error/booking-not-found.error";
import { DoctorNotFoundError } from "../error/doctor-not-found.error";
import { Booking } from "../model/booking.model";
import { DoctorSlot } from "../model/doctor-slot.model";
import { BookingRepository } from "../repository/booking.repository";
import { DoctorRepository } from "../repository/doctor.repository";
import { PatientRepository } from "../repository/patient.repository";
import { SlotRankingStrategy } from "../strategy/slot-ranking.strategy";

export class BookingService {
  private readonly bookingRepo: BookingRepository;
  private readonly doctorRepo: DoctorRepository;
  private readonly patientRepo: PatientRepository;

  constructor(
    bookingRepo: BookingRepository,
    doctorRepo: DoctorRepository,
    patientRepo: PatientRepository,
  ) {
    this.bookingRepo = bookingRepo;
    this.doctorRepo = doctorRepo;
    this.patientRepo = patientRepo;
  }

  public search(specialization: Specialization, strategy: SlotRankingStrategy) {
    const doctors = this.doctorRepo.findBySpecialization(specialization);

    const doctorSlots: DoctorSlot[] = [];

    for (const doctor of doctors) {
      for (const [slot, isAvailable] of doctor.getAvailability().entries()) {
        if (isAvailable) {
          doctorSlots.push(new DoctorSlot(doctor, slot));
        }
      }
    }

    return doctorSlots;
  }

  public book(patientId: string, doctorId: string, slot: string) {
    const doctor = this.doctorRepo.findById(doctorId);
    if (!doctor) {
      throw new DoctorNotFoundError();
    }

    const doctorAvailability = doctor.getAvailability();

    if (!doctorAvailability.has(slot)) {
      throw new Error(
        "Invalid slot: Doctor has not declared availability for this slot.",
      );
    }

    const patientBookings = this.bookingRepo.findByPatient(patientId);
    for (const booking of patientBookings) {
      if (booking.getSlot() === slot) {
        throw new Error(
          "Invalid slot: You already have a booking with doctor for this slot.",
        );
      }
    }

    if (doctorAvailability.get(slot)) {
      const booking = new Booking(patientId, doctorId, slot);
      this.bookingRepo.save(booking);
      doctor.setAvailability(slot, false);
      console.log("Booking created", booking);
      return booking;
    } else {
      const waitKey = doctorId + "*" + slot;
      this.bookingRepo.addToWaitList(waitKey, patientId);
      throw new Error("Slot already booked. Added to waitlist.");
    }
  }

  public cancel(bookingId: string) {
    const booking = this.bookingRepo.getBookingById(bookingId);
    if (!booking) {
      throw new BookingNotFoundError();
    }

    const doctor = this.doctorRepo.findById(booking.getDoctorId());
    if (!doctor) {
      throw new DoctorNotFoundError();
    }
    doctor.setAvailability(booking.getSlot(), true);
    this.bookingRepo.delete(booking);

    const waitKey = doctor.getId() + "*" + booking.getSlot();
    const nextPatientId = this.bookingRepo.removeFromWaitList(waitKey);
    if (nextPatientId) {
      this.book(nextPatientId, doctor.getId(), booking.getSlot());
    }
  }

  public viewBookingByDoctor(doctorId: string) {
    return this.bookingRepo.findByDoctor(doctorId);
  }

  public viewBookingByPatient(patientId: string) {
    return this.bookingRepo.findByPatient(patientId);
  }
}
