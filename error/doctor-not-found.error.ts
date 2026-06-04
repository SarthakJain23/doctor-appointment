import { CustomError } from "./custom.error";

export class DoctorNotFoundError extends CustomError {
  constructor() {
    super("Doctor not found", 404);
  }
}
