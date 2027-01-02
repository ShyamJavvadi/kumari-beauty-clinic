import floralGold from '../assets/floral-gold.webp';
import './FloralAccent.css';

/**
 * Decorative, non-interactive gold botanical accent positioned diagonally
 * behind Home Page section content without affecting layout flow.
 */
export default function FloralAccent({ variant = 'top-right', eager = false }) {
  return (
    <div
      className={`floral-accent floral-accent--${variant}`}
      aria-hidden="true"
    >
      <img
        src={floralGold}
        alt=""
        className="floral-accent__img"
        width="428"
        height="620"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}
