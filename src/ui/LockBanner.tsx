import { useNavigate } from 'react-router';
import { useApp } from '../state/store';
import { lockCopyBuild, lockCopySelling } from '../state/copy';
import { walletDeadline, walletNextRoute } from '../state/status';
import { Banner } from './Banner';
import { Button } from './Button';

/** Banner da trava conforme a carteira. phase "build" = S16/S17; "selling" = S18/S19/painel. */
export function LockBanner({ phase, hideWhenApproved = true }: { phase: 'build' | 'selling'; hideWhenApproved?: boolean }) {
  const wallet = useApp((s) => s.wallet);
  const nav = useNavigate();
  const deadline = walletDeadline(wallet);
  const copy = phase === 'build' ? lockCopyBuild(wallet.status, deadline, wallet.motivoRecusa) : lockCopySelling(wallet.status, deadline, wallet.motivoRecusa);
  if (!copy) return null;
  if (hideWhenApproved && wallet.status === 'aprovada' && phase === 'build') return null;
  return (
    <Banner
      variant={copy.variant}
      title={copy.title}
      action={
        copy.cta && (
          <Button variant="secondary" size="sm" onClick={() => nav(walletNextRoute(wallet))}>
            {copy.cta}
          </Button>
        )
      }
    >
      {copy.text}
    </Banner>
  );
}
