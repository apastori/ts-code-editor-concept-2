export class APIPistonExecutingCodeError extends Error {
  status: number
  constructor(status: number) {
    // Pass the message to the parent Error class
    super(`Piston API error executing code, status: ${status}`)
    // Set a custom name for the error
    this.name = 'APIPistonExecutingCodeError'
    this.status = status
    // Set the prototype explicitly for correct inheritance
    Object.setPrototypeOf(this, APIPistonExecutingCodeError.prototype)
  }
}
