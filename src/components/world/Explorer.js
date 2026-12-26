"use client";

import { useEffect, useRef, useState } from "react";
import { Adventurer, Icon } from "./Sprites";
import { controls, spawn, places, nearPlace, movePlayer, onGround } from "./island";

const tourThoughts = {
  frontend: "React 19, Next.js & Tailwind!",
  backend: "Node.js, Express & MongoDB!",
  languages: "C, C++, Python & DSA!",
  tools: "Git, Flutter & 2★ CP!",
};

export default function Explorer({
  field,
  paused,
  autoTour,
  setAutoTour,
  onEnter,
  onVisit,
  visited,
}) {
  const player = useRef(null);
  const point = useRef(spawn);
  const keys = useRef(new Set());
  const destination = useRef(null);
  const start = useRef(null);
  const tourIndex = useRef(0);
  const pauseTimer = useRef(null);
  const dustTimer = useRef(0);

  const [near, setNear] = useState(null);
  const [marker, setMarker] = useState(null);
  const [thought, setThought] = useState(null);
  const [puffs, setPuffs] = useState([]);
  const [burstPlace, setBurstPlace] = useState(null);

  function walkTo(target, fromUser = false) {
    if (fromUser) {
      setAutoTour(false);
      setThought(null);
    }
    clearTimeout(pauseTimer.current);
    keys.current.clear();
    destination.current = target;
    setMarker(fromUser ? target : null);
    start.current?.();
  }

  function walkOnGrass(event) {
    field.current.parentElement.focus({ preventScroll: true });
    const bounds = field.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) * 100) / bounds.width;
    const y = ((event.clientY - bounds.top) * 100) / bounds.height;
    walkTo(onGround(x, y), true);
  }

  // Auto-roam guided tour between skill landmarks
  useEffect(() => {
    if (paused || !autoTour) {
      clearTimeout(pauseTimer.current);
      return;
    }

    const goNext = () => {
      const target = places[tourIndex.current % places.length];
      tourIndex.current = (tourIndex.current + 1) % places.length;
      setThought(null);
      destination.current = target;
      setMarker(null);
      start.current?.();
    };

    pauseTimer.current = setTimeout(goNext, 650);
    return () => clearTimeout(pauseTimer.current);
  }, [autoTour, paused]);

  useEffect(() => {
    if (paused) return;
    const surface = field.current;
    const game = surface.parentElement;
    const avatar = player.current;
    const held = keys.current;
    let frame = 0;
    const bounds = game.getBoundingClientRect();
    let visible =
      bounds.top < innerHeight - bounds.height / 2 &&
      bounds.bottom > bounds.height / 2;
    let lastTime = performance.now();
    let ratio;

    const resize = () => {
      ratio = surface.offsetWidth / surface.offsetHeight;
    };
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(surface);

    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5;
        if (!visible) blur();
      },
      { threshold: 0.5 }
    );
    visibility.observe(game);

    start.current = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    };

    function stop() {
      held.clear();
      destination.current = null;
      avatar.classList.remove("walking");
    }

    function blur() {
      stop();
      setMarker(null);
    }

    function keyDown(event) {
      if (!visible || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      const focused = game.contains(event.target);
      if (!focused && event.target !== document.body && !event.target.closest('a[href="#skills"]')) return;
      const key = event.key.toLowerCase();
      if (!focused && key.startsWith("arrow")) return;
      if (Object.hasOwn(controls, key)) {
        event.preventDefault();
        if (event.repeat) return;
        setAutoTour(false);
        setThought(null);
        clearTimeout(pauseTimer.current);
        destination.current = null;
        setMarker(null);
        held.add(key);
        start.current();
      } else if (key === "e" && !event.repeat) {
        const place = nearPlace(point.current);
        if (place) {
          blur();
          onEnter(place.id);
        }
      } else if (key === "Escape") {
        blur();
      }
    }

    function keyUp(event) {
      held.delete(event.key.toLowerCase());
    }

    function spawnDust(x, y, time) {
      if (time - dustTimer.current < 190) return;
      dustTimer.current = time;
      const id = `${time}-${Math.random()}`;
      setPuffs((prev) => [...prev.slice(-5), { id, x, y }]);
      setTimeout(() => {
        setPuffs((prev) => prev.filter((p) => p.id !== id));
      }, 480);
    }

    function tick(time) {
      const seconds = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      const target = destination.current;

      if (target || held.size) {
        const previous = point.current;
        const next = movePlayer(previous, held, target, seconds, ratio);
        const moving = previous.x !== next.x || previous.y !== next.y;
        avatar.classList.toggle("walking", moving);
        if (previous.x !== next.x) {
          avatar.classList.toggle("face-left", previous.x > next.x);
        }
        avatar.style.left = next.x + "%";
        avatar.style.top = next.y + "%";
        point.current = next;
        const nearby = nearPlace(next);
        setNear(nearby);

        if (moving) spawnDust(previous.x, previous.y, time);

        if (next.arrived) {
          const arrivedTarget = destination.current;
          destination.current = null;
          avatar.classList.remove("walking");
          setMarker(null);

          if (autoTour && arrivedTarget?.id) {
            onVisit?.(arrivedTarget.id);
            setBurstPlace(arrivedTarget.id);
            setTimeout(() => setBurstPlace(null), 900);
            setThought({
              id: arrivedTarget.id,
              text: tourThoughts[arrivedTarget.id] || `Checking ${arrivedTarget.name}!`,
            });
            clearTimeout(pauseTimer.current);
            pauseTimer.current = setTimeout(() => {
              const nextPlace = places[tourIndex.current % places.length];
              tourIndex.current = (tourIndex.current + 1) % places.length;
              setThought(null);
              destination.current = nextPlace;
              start.current?.();
            }, 2800);
          } else if (arrivedTarget?.id) {
            onEnter(arrivedTarget.id);
          }
        }
      } else {
        avatar.classList.remove("walking");
      }

      frame = destination.current || held.size ? requestAnimationFrame(tick) : 0;
    }

    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    window.addEventListener("blur", blur);
    return () => {
      stop();
      clearTimeout(pauseTimer.current);
      start.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", blur);
    };
  }, [field, paused, autoTour, setAutoTour, onEnter, onVisit]);

  return (
    <>
      <div aria-hidden="true" className="meadow" onClick={walkOnGrass} />

      {/* Footstep dust puffs */}
      {puffs.map((puff) => (
        <span
          key={puff.id}
          aria-hidden="true"
          className="dust-puff"
          style={{ left: puff.x + "%", top: puff.y + "%" }}
        />
      ))}

      {marker && (
        <div
          className="destination"
          style={{ left: marker.x + "%", top: marker.y + "%" }}
        />
      )}

      <nav aria-label="Explore the island">
        {places.map((place) => (
          <button
            key={place.id}
            className={`place ${place.id} ${near === place || marker === place ? "active" : ""}`}
            aria-label={place.name}
            onClick={(event) => {
              if (
                event.detail === 0 ||
                near === place ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ) {
                setAutoTour(false);
                setThought(null);
                setMarker(null);
                onEnter(place.id);
              } else {
                walkTo(place, true);
              }
            }}
          >
            <span className={`sign ${burstPlace === place.id ? "burst" : ""}`}>
              <span className="frame">
                {visited.includes(place.id) ? (
                  <span className="visited">✓</span>
                ) : (
                  <Icon name={place.id} />
                )}
                {place.name}
              </span>
              <span className="pointer" />
            </span>
          </button>
        ))}
      </nav>

      <div
        ref={player}
        className="avatar"
        style={{ left: spawn.x + "%", top: spawn.y + "%" }}
      >
        {thought ? (
          <button
            type="button"
            className="thought frame"
            onClick={() => onEnter(thought.id)}
            aria-label={`Open ${thought.id} skills`}
          >
            <Icon name={thought.id} />
            <span>{thought.text}</span>
          </button>
        ) : near && !marker && !autoTour ? (
          <button className="enter frame" onClick={() => onEnter(near.id)}>
            <kbd>E</kbd> {near.name}
          </button>
        ) : (
          <span className="player-marker" />
        )}
        <div className="figure">
          <Adventurer />
        </div>
      </div>
    </>
  );
}
