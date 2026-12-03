import { useMemo } from 'react';
import { Smartphone } from 'lucide-react';

/** QR decorativo (não aponta para lugar nenhum). */
export function Qr({ seed = 7, label = 'QR code ilustrativo' }: { seed?: number; label?: string }) {
  const cells = useMemo(() => {
    let x = seed * 9301 + 49297;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    const out: boolean[] = [];
    for (let r = 0; r < 21; r++)
      for (let c = 0; c < 21; c++) {
        const inFinder = (rr: number, cc: number) => r >= rr && r < rr + 7 && c >= cc && c < cc + 7;
        const finder = inFinder(0, 0) || inFinder(0, 14) || inFinder(14, 0);
        if (finder) {
          const lr = r % 14 === r ? r : r - 14;
          const lc = c % 14 === c ? c : c - 14;
          const ring = lr === 0 || lr === 6 || lc === 0 || lc === 6;
          const core = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
          out.push(ring || core);
        } else out.push(rnd() > 0.52);
      }
    return out;
  }, [seed]);
  return (
    <div className="qr" role="img" aria-label={label}>
      {cells.map((on, i) => (
        <span key={i} className={on ? 'on' : ''} />
      ))}
    </div>
  );
}

export function ContinueOnPhone({ what }: { what: string }) {
  return (
    <div className="card card--tight row" style={{ alignItems: 'center', gap: 16 }}>
      <Qr seed={what.length} label="QR code ilustrativo para continuar pelo celular" />
      <div className="stack-sm">
        <p className="row" style={{ fontWeight: 700, gap: 8 }}>
          <Smartphone size={18} aria-hidden /> Continuar pelo celular
        </p>
        <p className="small muted">
          Aponte a câmera do celular para o código e {what} por lá. Tudo o que você já preencheu continua salvo.
        </p>
      </div>
    </div>
  );
}
