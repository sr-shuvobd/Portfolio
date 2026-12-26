"use client";

import { useEffect, useRef, useState } from "react";
import { Adventurer, Icon } from "./Sprites";
import { controls, spawn, places, nearPlace, movePlayer, onGround } from "./island";

export default function Explorer({ field, paused, onEnter, visited }) {
  const player = useRef(null);
  const point = useRef(spawn);
  const keys = useRef(new Set());
  const destination = useRef(null);
  const start = useRef(null);
  const [near, setNear] = useState();
  const [marker, setMarker] = useState(null);

  function walkTo(target) {
    keys.current.clear();
    destination.current = target;
    setMarker(target);
    start.current?.();
  }

  function walkOnGrass(event) {
    field.current.parentElement.focus({ preventScroll: true });
    const bounds = field.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * 100 / bounds.width;
    const y = (event.clientY - bounds.top) * 100 / bounds.height;
    walkTo(onGround(x, y));
  }

  useEffect(() => {
    if (paused) return;
    const surface = field.current;
    const game = surface.parentElement;
    const avatar = player.current;
    const held = keys.current;
    let frame = 0;
    const bounds = game.getBoundingClientRect();
    let visible = bounds.top < innerHeight - bounds.height / 2 && bounds.bottom > bounds.height / 2;
    let lastTime = performance.now();
    let ratio;
    const resize = () => { ratio = surface.offsetWidth / surface.offsetHeight; };
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(surface);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      if (!visible) blur();
    }, { threshold: 0.5 });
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

    function tick(time) {
      const seconds = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      const target = destination.current;
      if (target || held.size) {
        const previous = point.current;
        const next = movePlayer(previous, held, target, seconds, ratio);
        avatar.classList.toggle("walking", previous.x !== next.x || previous.y !== next.y);
        if (previous.x !== next.x) avatar.classList.toggle("face-left", previous.x > next.x);
        avatar.style.left = next.x + "%";
        avatar.style.top = next.y + "%";
        point.current = next;
        setNear(nearPlace(next));
        if (next.arrived) {
          blur();
          if (target.id) onEnter(target.id);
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
      start.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", blur);
    };
  }, [field, paused, onEnter]);

  return (
    <>
      <div aria-hidden="true" className="meadow" onClick={walkOnGrass} />
      {marker && <div className="destination" style={{ left: marker.x + "%", top: marker.y + "%" }} />}
      <nav aria-label="Explore the island">
        {places.map(place => (
          <button key={place.id}
            className={`place ${place.id} ${near === place || marker === place ? "active" : ""}`}
            aria-label={place.name}
            onClick={event => {
              if (event.detail === 0 || near === place || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setMarker(null);
                onEnter(place.id);
              } else {
                walkTo(place);
              }
            }}>
            <span className="sign">
              <span className="frame">
                {visited.includes(place.id) ? <span className="visited">✓</span> : <Icon name={place.id} />}
                {place.name}
              </span>
              <span className="pointer" />
            </span>
          </button>
        ))}
      </nav>
      <div ref={player} className="avatar" style={{ left: spawn.x + "%", top: spawn.y + "%" }}>
        {near && !marker ? (
          <button className="enter frame" onClick={() => onEnter(near.id)}>
            <kbd>E</kbd> {near.name}
          </button>
        ) : <span className="player-marker" />}
        <div className="figure"><Adventurer /></div>
      </div>
    </>
  );
}
