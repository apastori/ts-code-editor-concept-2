import { URLNotValidError } from '../errors/URLNotValidError'

import { isValidURL } from '../utils/isValidURL'
import { parseJSON } from '../utils/parseJSON'
import { BASE_URL } from '../constants/constants'
import { APIPistonFetchingDataError } from '../errors/APIPistonFetchingDataError'
import type { PistonExecuteCodeResponse } from '../types/PistonAPIResultExecuteCode'

if (!isValidURL(BASE_URL)) throw new URLNotValidError(BASE_URL)

export const fetchLanguageInfo = async (): Promise<PistonExecuteCodeResponse[]> => {
  const response: Response = await fetch(`${BASE_URL}/runtimes`, {
    method: 'GET'
  })

  if (!response.ok) {
    throw new APIPistonFetchingDataError(response.status)
  }

  return parseJSON<PistonExecuteCodeResponse[]>(response)
}