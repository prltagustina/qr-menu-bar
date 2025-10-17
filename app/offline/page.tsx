import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { WifiOff } from "lucide-react"

export default function OfflinePage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <WifiOff className="h-12 w-12 text-muted-foreground" />
          </div>
          <CardTitle className="text-2xl text-center">Sin Conexión</CardTitle>
          <CardDescription className="text-center">
            No hay conexión a internet. Por favor verifica tu conexión e intenta nuevamente.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground">
            El menú se cargará automáticamente cuando recuperes la conexión.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
