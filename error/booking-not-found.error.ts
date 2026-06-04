import { CustomError } from "./custom.error";

export class BookingNotFoundError extends CustomError {
  constructor() {
    super("Booking not Found", 404);
  }
}
