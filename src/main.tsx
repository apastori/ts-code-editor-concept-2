import { StrictMode } from 'react'
import ReactDOM, { type Root } from 'react-dom/client'
import App from './App.tsx'
import { RootNotDivElementError } from './errors/RootNotDivError.ts'
import { RootNotFoundError } from './errors/RootNotFoundError.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// Get the Root Element from the DOM
const rootElement: HTMLElement | null = document.getElementById('root')

//Check if Root Element was Found in DOM
if (!rootElement) throw new RootNotFoundError()

//Check if Root Element is a Classic Div Element
if (!(rootElement instanceof HTMLDivElement)) throw new RootNotDivElementError()

// Create a root using the container
const root: Root = ReactDOM.createRoot(rootElement as HTMLDivElement)

export const queryClient: QueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes unless new data is fetched
      refetchOnWindowFocus: false,
    },
  },
})

root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      {/* Devtools should be last */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
)
