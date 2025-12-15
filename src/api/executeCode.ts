import { LANGUAGE_VERSIONS } from '../constants/constants'
import { APIPistonExecutingCodeError } from '../errors/APIPistonExecutingCodeError'
import { URLNotValidError } from '../errors/URLNotValidError'
import type { languages } from '../types/languages'
import type { PistonExecuteCodeResponse } from '../types/PistonAPIResultExecuteCode'
import type { PistonRequestBody } from '../types/PistonRequestBody'
import { isValidURL } from '../utils/isValidURL'
import { parseJSON } from '../utils/parseJSON'
import { BASE_URL } from '../constants/constants'

if (!isValidURL(BASE_URL)) throw new URLNotValidError(BASE_URL)

export const executeCode = async (
  language: languages,
  sourceCode: string
): Promise<PistonExecuteCodeResponse> => {
  const bodyAPIRequest: PistonRequestBody = {
    language,
    version: LANGUAGE_VERSIONS[language],
    files: [{ content: sourceCode }]
  }
  const response: Response = await fetch(`${BASE_URL}/execute`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(bodyAPIRequest)
  })

  if (!response.ok) {
    throw new APIPistonExecutingCodeError(response.status)
  }

  return parseJSON<PistonExecuteCodeResponse>(response)
}
