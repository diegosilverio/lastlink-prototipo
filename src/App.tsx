import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { ToastProvider } from './ui/Toast';
import { ScenarioPanel } from './ui/ScenarioPanel';
import { screenForPath } from './state/reference';
import { S00Landing } from './screens/S00-Landing';
import { S01CriarConta } from './screens/S01-CriarConta';
import { S02SobreVoce } from './screens/S02-SobreVoce';
import { S06BoasVindas } from './screens/S06-BoasVindas';
import { S07TipoProduto } from './screens/S07-TipoProduto';
import { S08ARecebimento } from './screens/S08A-Recebimento';
import { S08CarteiraTitular } from './screens/S08-CarteiraTitular';
import { S09CarteiraDados } from './screens/S09-CarteiraDados';
import { S10CarteiraEndereco } from './screens/S10-CarteiraEndereco';
import { S11CarteiraDocumento } from './screens/S11-CarteiraDocumento';
import { S12CarteiraEnvio } from './screens/S12-CarteiraEnvio';
import { S13CarteiraSelfie } from './screens/S13-CarteiraSelfie';
import { S14CarteiraEnviada } from './screens/S14-CarteiraEnviada';
import { S15Produto } from './screens/S15-Produto';
import { S16ConfigProduto } from './screens/S16-ConfigProduto';
import { S17Oferta } from './screens/S17-Oferta';
import { S18Ofertas } from './screens/S18-Ofertas';
import { S19SeuLink } from './screens/S19-SeuLink';
import { S20Checkout } from './screens/S20-Checkout';
import { S21Painel } from './screens/S21-Painel';
import { Produtos, Financeiro, ForaEscopo } from './screens/ForaEscopo';

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const s = screenForPath(pathname);
    document.title = s ? `${s.label} · Lastlink` : 'Lastlink';
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <ToastProvider>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<S00Landing />} />
        <Route path="/criar-conta" element={<S01CriarConta />} />
        <Route path="/sobre-voce" element={<S02SobreVoce />} />
        <Route path="/boas-vindas" element={<S06BoasVindas />} />
        <Route path="/tipo" element={<S07TipoProduto />} />
        <Route path="/recebimento" element={<S08ARecebimento />} />
        <Route path="/carteira/titular" element={<S08CarteiraTitular />} />
        <Route path="/carteira/dados" element={<S09CarteiraDados />} />
        <Route path="/carteira/endereco" element={<S10CarteiraEndereco />} />
        <Route path="/carteira/documento" element={<S11CarteiraDocumento />} />
        <Route path="/carteira/envio" element={<S12CarteiraEnvio />} />
        <Route path="/carteira/selfie" element={<S13CarteiraSelfie />} />
        <Route path="/carteira/enviada" element={<S14CarteiraEnviada />} />
        <Route path="/produto/novo" element={<S15Produto />} />
        <Route path="/produto/:id" element={<S16ConfigProduto />} />
        <Route path="/produto/:id/oferta" element={<S17Oferta />} />
        <Route path="/produto/:id/ofertas" element={<S18Ofertas />} />
        <Route path="/produto/:id/link" element={<S19SeuLink />} />
        <Route path="/checkout/:offerId" element={<S20Checkout />} />
        <Route path="/painel" element={<S21Painel />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/financeiro" element={<Financeiro />} />
        <Route path="/fora-do-escopo/:area" element={<ForaEscopo />} />
        <Route path="*" element={<ForaEscopo />} />
      </Routes>
      <ScenarioPanel />
    </ToastProvider>
  );
}
