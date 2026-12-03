import { useApp } from '../state/store';
import type { Offer } from '../state/types';
import { getProductStatus, productStatusMeta } from '../state/status';
import { Modal } from './Modal';
import { LinkBox } from './LinkBox';
import { LockBanner } from './LockBanner';
import { Badge } from './Badge';

/** Modal "Links de venda" (step 19 da referência), agora com o estado explícito. */
export function LinksModal({ offer, onClose }: { offer: Offer | null; onClose: () => void }) {
  const s = useApp();
  const product = offer && s.products.find((p) => p.id === offer.productId);
  if (!offer || !product) return null;
  const status = getProductStatus(product, s.offers, s.wallet);
  return (
    <Modal open onClose={onClose} title="Links de venda" wide>
      <div className="stack">
        <div className="row wrap" style={{ gap: 8 }}>
          <span className="muted">
            {product.name} · {offer.name}
          </span>
          <Badge tone={productStatusMeta[status].tone}>{productStatusMeta[status].label}</Badge>
        </div>
        <LockBanner phase="selling" />
        <LinkBox label="Checkout" display={`pay.lastlink.com/${offer.slug}`} offer={offer} />
        <LinkBox label="Página de vendas" display={`lastlink.com/p/${offer.slug}`} offer={offer} />
        <p className="small muted">No protótipo, o link copiado abre o checkout local.</p>
      </div>
    </Modal>
  );
}
