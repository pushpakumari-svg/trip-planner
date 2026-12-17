export class ValidationError extends Error{
  constructor (message,error = []){
    super(message);
    this.name = "ValidationError";
    this.statusCode = 400;
    this.error = error;
  }
}