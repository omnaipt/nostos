import { Suspense, lazy, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { destinoCorreto, ladoDoHost } from "@/lib/dominios";
import { Toaster } from "sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { RoleProvider, useRole } from "@/contexts/RoleContext";
import { INICIO, homeForRole } from "@/lib/roles";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Landing from "@/pages/Landing";
import Marca from "@/pages/Marca";
import Urbs from "@/pages/Urbs";
import Pulse from "@/pages/Pulse";
import Privacidade from "@/pages/Privacidade";
import Onboarding from "@/pages/Onboarding";
import Availability from "@/pages/Availability";
import Balcao from "@/pages/Balcao";
import Settings from "@/pages/Settings";
import Customers from "@/pages/Customers";
import Margins from "@/pages/Margins";
import Stats from "@/pages/Stats";
import MenuPage from "@/pages/MenuPage";
import MenuImportReview from "@/pages/MenuImportReview";
import Pantry from "@/pages/Pantry";
import Entradas from "@/pages/Entradas";
import Inventario from "@/pages/Inventario";
import SaftClose from "@/pages/SaftClose";
import KitchenSheet from "@/pages/KitchenSheet";
import Haccp from "@/pages/Haccp";
import HaccpRegistar from "@/pages/HaccpRegistar";
import HaccpRecepcao from "@/pages/HaccpRecepcao";
import HaccpNc from "@/pages/HaccpNc";
import HaccpNcDetail from "@/pages/HaccpNcDetail";
import HaccpPontos from "@/pages/HaccpPontos";
import HaccpPonto from "@/pages/HaccpPonto";
import HaccpFornecedores from "@/pages/HaccpFornecedores";
import HaccpDossie from "@/pages/HaccpDossie";
import HaccpDossiePrint from "@/pages/HaccpDossiePrint";
import PublicBooking from "@/pages/PublicBooking";
import PublicMenu from "@/pages/PublicMenu";
import PublicTakeaway from "@/pages/PublicTakeaway";
import RecoverPassword from "@/pages/RecoverPassword";
import ResetPassword from "@/pages/ResetPassword";
import Pesquisa from "@/pages/Pesquisa";
import Ajuda from "@/pages/Ajuda";
import Conta from "@/pages/Conta";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

// nostos corps: só entra em builds a partir de 01-12-2026 (vite.config.ts).
// Com a constante a false, a página nem chega ao bundle.
const Corps = __NOSTOS_CORPS__ ? lazy(() => import("@/pages/Corps")) : null;

// A raiz mostra sempre a página da marca, com ou sem sessão (David, 02-12 e
// 27-12-2026). O Início da aplicação de restaurantes vive em /inicio:
// owner/gestor → Dashboard; balcão → /balcao; cozinha → /ementa (spec Roles 29-07).
function Inicio() {
  return (
    <ProtectedRoute>
      <RoleProvider>
        <AppShell>
          <RoleHome />
        </AppShell>
      </RoleProvider>
    </ProtectedRoute>
  );
}

function RoleHome() {
  const { role, isLoading } = useRole();
  const navigate = useNavigate();
  const home = isLoading ? INICIO : homeForRole(role);
  useEffect(() => {
    if (!isLoading && home !== INICIO) navigate(home, { replace: true });
  }, [isLoading, home, navigate]);
  if (isLoading || home !== INICIO) return null;
  return <Dashboard />;
}

// Página autenticada do backoffice com a navegação global (auditoria 29-07) e
// o gating por perfil (spec Roles 29-07). A ficha de cozinha
// (/fichas/:id/imprimir) fica de fora: é folha de impressão, o chrome só sujava
// o papel.
function Backoffice({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <RoleProvider>
        <AppShell>
          <RoleGate>{children}</RoleGate>
        </AppShell>
      </RoleProvider>
    </ProtectedRoute>
  );
}

// rest.nostos.pt abre na aplicação; nostos.pt e as pré-visualizações abrem na marca.
function Raiz() {
  return ladoDoHost(window.location.host) === "rest" ? <Navigate to={INICIO} replace /> : <Marca />;
}

// Navegação dentro da SPA que atravesse de lado (ex.: "Entrar" em nostos.pt) sai para o
// domínio certo. Os pedidos diretos já chegam redirecionados pelo vercel.json.
function GuardaDominio() {
  const { pathname, search, hash } = useLocation();
  const destino = destinoCorreto(window.location.host, pathname, search + hash);
  useEffect(() => {
    if (destino) window.location.replace(destino);
  }, [destino]);
  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <GuardaDominio />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/r/:slug" element={<PublicBooking />} />
            <Route path="/m/:slug" element={<PublicMenu />} />
            <Route path="/m/:slug/levar" element={<PublicTakeaway />} />
            <Route path="/recuperar-password" element={<RecoverPassword />} />
            <Route path="/repor-password" element={<ResetPassword />} />
            {/* Site da marca (13-11-2026): verticais em páginas públicas próprias. */}
            <Route path="/rest" element={<Landing />} />
            <Route path="/urbs" element={<Urbs />} />
            <Route path="/pulse" element={<Pulse />} />
            {Corps && (
              <Route
                path="/corps"
                element={
                  <Suspense fallback={null}>
                    <Corps />
                  </Suspense>
                }
              />
            )}
            <Route path="/privacidade" element={<Privacidade />} />
            <Route path="/" element={<Raiz />} />
            <Route path={INICIO} element={<Inicio />} />
            <Route path="/disponibilidade" element={<Backoffice><Availability /></Backoffice>} />
            <Route path="/balcao" element={<Backoffice><Balcao /></Backoffice>} />
            <Route path="/clientes" element={<Backoffice><Customers /></Backoffice>} />
            <Route path="/ementa" element={<Backoffice><MenuPage /></Backoffice>} />
            <Route path="/ementa/rever/:importId" element={<Backoffice><MenuImportReview /></Backoffice>} />
            <Route path="/definicoes" element={<Backoffice><Settings /></Backoffice>} />
            {/* A barra (sprint 09) */}
            <Route path="/pesquisa" element={<Backoffice><Pesquisa /></Backoffice>} />
            <Route path="/ajuda" element={<Backoffice><Ajuda /></Backoffice>} />
            <Route path="/conta" element={<Backoffice><Conta /></Backoffice>} />
            <Route path="/margens" element={<Backoffice><Margins /></Backoffice>} />
            <Route path="/estatisticas" element={<Backoffice><Stats /></Backoffice>} />
            <Route path="/despensa" element={<Backoffice><Pantry /></Backoffice>} />
            <Route path="/entradas" element={<Backoffice><Entradas /></Backoffice>} />
            <Route path="/inventario" element={<Backoffice><Inventario /></Backoffice>} />
            <Route path="/fecho-dia" element={<Backoffice><SaftClose /></Backoffice>} />
            {/* HACCP (sprint 02) */}
            <Route path="/haccp" element={<Backoffice><Haccp /></Backoffice>} />
            <Route path="/haccp/registar/:turnId" element={<Backoffice><HaccpRegistar /></Backoffice>} />
            <Route path="/haccp/recepcao" element={<Backoffice><HaccpRecepcao /></Backoffice>} />
            <Route path="/haccp/nc" element={<Backoffice><HaccpNc /></Backoffice>} />
            <Route path="/haccp/nc/:id" element={<Backoffice><HaccpNcDetail /></Backoffice>} />
            <Route path="/haccp/pontos" element={<Backoffice><HaccpPontos /></Backoffice>} />
            <Route path="/haccp/pontos/:id" element={<Backoffice><HaccpPonto /></Backoffice>} />
            <Route path="/haccp/fornecedores" element={<Backoffice><HaccpFornecedores /></Backoffice>} />
            <Route path="/haccp/dossie" element={<Backoffice><HaccpDossie /></Backoffice>} />
            {/* Página de impressão do dossiê: sem chrome, como a ficha de cozinha. */}
            <Route
              path="/haccp/dossie/imprimir"
              element={
                <ProtectedRoute>
                  <HaccpDossiePrint />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fichas/:menuItemId/imprimir"
              element={
                <ProtectedRoute>
                  <KitchenSheet />
                </ProtectedRoute>
              }
            />
            {/* Rota antiga: a Vista de Dia foi substituída pela Vista de Disponibilidade. */}
            <Route path="/reservas" element={<Navigate to="/disponibilidade" replace />} />
            <Route path="/index" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster richColors position="top-right" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
