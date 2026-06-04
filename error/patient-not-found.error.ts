import { CustomError } from "./custom.error";

export class PatientNotFoundError extends CustomError {
  constructor() {
    super("Patient not found", 404);
  }
}
