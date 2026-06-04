export class Patient {
  private readonly id: string;
  private readonly name: string;

  constructor(name: string) {
    this.id = "P" + crypto.randomUUID();
    this.name = name;
  }

  public getId() {
    return this.id;
  }
}
