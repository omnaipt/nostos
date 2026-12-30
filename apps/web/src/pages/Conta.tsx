import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useRole } from "@/contexts/RoleContext";
import { useActiveRestaurant } from "@/hooks/use-active-restaurant";
import { ROLE_HINT, ROLE_LABEL } from "@/lib/roles";

// A minha conta: quem sou nesta casa. Só leitura; o perfil muda-o o dono, em Definições, Equipa.
export default function Conta() {
  const { user } = useAuth();
  const { role } = useRole();
  const { data: restaurant } = useActiveRestaurant();
  const dados: [string, string][] = [
    ["Email", user?.email ?? "Sem email"],
    ["Restaurante", restaurant?.name ?? "Nenhum"],
    ["Perfil", ROLE_LABEL[role]],
    ["O que vês", ROLE_HINT[role]],
  ];
  return (
    <div className="container max-w-2xl py-8">
      <header className="mb-6">
        <h1>A minha conta</h1>
      </header>
      <Card className="mb-6">
        <CardContent className="py-5">
          <dl className="grid gap-4 sm:grid-cols-[10rem_1fr]">
            {dados.map(([k, v]) => (
              <div key={k} className="sm:contents">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="min-w-0 break-words font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {role !== "owner" && <p className="mt-4 text-sm text-muted-foreground">Para mudares o perfil, fala com o dono da casa.</p>}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Palavra-passe</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">Enviamos-te uma ligação por email para escolheres outra.</p>
          <Link to="/recuperar-password" className={buttonVariants({ variant: "outline" })}>
            Mudar a palavra-passe
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
