import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/** The transparent artwork stays separate from the small interaction animation. */
export function Cockatiel() {
  const artwork = useRef(null);
  const animation = useRef(null);

  useEffect(() => () => animation.current?.kill(), []);

  function hop() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animation.current?.kill();
    const bird = artwork.current;
    gsap.set(bird, { y: 0, rotation: 0, scaleX: 1, scaleY: 1 });
    animation.current = gsap.timeline()
      .to(bird, { scaleX: 1.04, scaleY: .95, duration: .12, ease: 'power2.out' })
      .to(bird, { y: -20, rotation: -5, scaleX: .98, scaleY: 1.02, duration: .22, ease: 'power2.out' })
      .to(bird, { y: 0, rotation: 3, scaleX: 1.03, scaleY: .97, duration: .26, ease: 'power2.in' })
      .to(bird, { rotation: 0, scaleX: 1, scaleY: 1, duration: .3, ease: 'elastic.out(1, .5)' });
  }

  return (
    <button className="cockatiel" onClick={hop} aria-label="Faire sautiller la calopsitte cartoon">
      <span className="cockatiel-idle">
        <img
          ref={artwork}
          className="cockatiel-artwork"
          src="/images/calopsitte-jaune.png"
          alt=""
          width="1024"
          height="1536"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </span>
    </button>
  );
}
