export class APIPistonFetchingDataError extends Error {
  status: number
  constructor(status: number) {
    // Pass the message to the parent Error class
    super(`Piston API fetching language data, status: ${status}`)
    // Set a custom name for the error
    this.name = 'APIPistonFetchingDataError'
    this.status = status
    // Set the prototype explicitly for correct inheritance
    Object.setPrototypeOf(this, APIPistonFetchingDataError.prototype)
  }
}
