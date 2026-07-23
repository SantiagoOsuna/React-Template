import { Button, Card, Container, Input } from "@/components";

function App() {
  return (
    <Container>
      <div className="py-12">
        <Card>
          <h1 className="mb-6 text-3xl font-bold">Login</h1>

          <div className="space-y-4">
            <Input
              label="Correo electrónico"
              placeholder="correo@empresa.com"
            />

            <Input label="Contraseña" type="password" />

            <Button>Iniciar sesión</Button>

            <Button>Guardar</Button>

            <Button variant="outline">Cancelar</Button>

            <Button variant="danger">Eliminar</Button>

            <Button variant="ghost">Cancelar</Button>

            <Button variant="secondary">Secundario</Button>
          </div>
        </Card>
      </div>
    </Container>
  );
}

export default App;
