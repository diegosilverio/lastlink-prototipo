import green from '../assets/lastlink-logo-green.svg';
import white from '../assets/lastlink-logo-white.svg';

/** Logo da Lastlink: "green" em fundos claros, "white" em fundos escuros. */
export function Logo({ tone = 'green', height = 24 }: { tone?: 'green' | 'white'; height?: number }) {
  return <img src={tone === 'white' ? white : green} alt="Lastlink" height={height} style={{ display: 'block', height, width: 'auto' }} />;
}
