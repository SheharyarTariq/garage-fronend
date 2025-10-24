import { AppProvider } from "../app-context";

export function ClientProvider({ children }: { children: React.ReactNode }) {
  return <AppProvider> {children} </AppProvider>
  ;
}
