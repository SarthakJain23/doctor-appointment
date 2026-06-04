import { Booking } from "../model/booking.model";

export class BookingRepository {
  private readonly bookingMap: Map<string, Booking>;
  private readonly waitList: Map<string, Array<string>>;

  constructor() {
    this.bookingMap = new Map<string, Booking>();
    this.waitList = new Map<string, Array<string>>();
  }

  public save(booking: Booking) {
    this.bookingMap.set(booking.getId(), booking);
  }

  public delete(booking: Booking) {
    this.bookingMap.delete(booking.getId());
  }

  public getBookingById(id: string) {
    return this.bookingMap.get(id) ?? null;
  }

  public findByDoctor(doctorId: string) {
    const bookings: Booking[] = [];
    for (const booking of this.bookingMap.values()) {
      if (booking.getDoctorId() === doctorId) {
        bookings.push(booking);
      }
    }
    return bookings;
  }

  public findByPatient(patientId: string) {
    const bookings: Booking[] = [];
    for (const booking of this.bookingMap.values()) {
      if (booking.getPatientId() === patientId) {
        bookings.push(booking);
      }
    }
    return bookings;
  }

  public addToWaitList(doctorSlotKey: string, patientId: string) {
    if (!this.waitList.has(doctorSlotKey)) {
      this.waitList.set(doctorSlotKey, []);
    }
    this.waitList.get(doctorSlotKey)!.push(patientId);
  }

  public removeFromWaitList(doctorSlotKey: string) {
    if (!this.waitList.has(doctorSlotKey)) {
      return null;
    }
    const list = this.waitList.get(doctorSlotKey) || [];
    if (list.length > 0) {
      const firstPatientId = list.shift()!;
      this.waitList.set(doctorSlotKey, list);
      return firstPatientId;
    }
    return null;
  }
}
