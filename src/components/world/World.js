"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiMaximize, FiMinimize, FiPause, FiPlay, FiVolume2, FiVolumeX } from "react-icons/fi";
import { LuMouse } from "react-icons/lu";
import { Adventurer, Icon, Sparkle } from "./Sprites";
import Explorer from "./Explorer";
import Panels from "./Panels";
import { places } from "./island";
import "./world.css";

const discoveries = "shohanur:skill-island";
const sparks = [
  [9, 16], [16, 10], [28, 6], [40, 28], [67, 6], [85, 14], [94, 22],
  [17, 47], [36, 48], [60, 44], [80, 43], [9, 69], [27, 84], [41, 75],
  [63, 79], [84, 74], [94, 55], [58, 55], [44, 61], [77, 82],
];

function useEffects() {
  const context = useRef(null);
  const [sound, setSound] = useState(false);
  const play = useCallback((opening) => {
    const audio = context.current;
    if (!audio) return;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const now = audio.currentTime;
    tone.type = "square";
    tone.frequency.setValueAtTime(opening ? 420 : 720, now);
    tone.frequency.exponentialRampToValueAtTime(opening ? 1050 : 330, now + 0.09);
    volume.gain.setValueAtTime(0.035, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    tone.connect(volume).connect(audio.destination);
    tone.start(now);
    tone.stop(now + 0.14);
  }, []);
  useEffect(() => () => { context.current?.close(); }, []);
  function toggle() {
    if (sound) {
      context.current.close();
      context.current = null;
    } else {
      context.current = new AudioContext();
      play(true);
    }
    setSound(!sound);
  }
  return { sound, play, toggle };
}

export default function World({ categories }) {
  const stage = useRef(null);
  const field = useRef(null);
  const [panel, setPanel] = useState(null);
  const [visited, setVisited] = useState([]);
  const [autoTour, setAutoTour] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const { sound, play, toggle } = useEffects();

  const markVisited = useCallback((id) => {
    if (places.some((place) => place.id === id)) {
      setVisited((previous) => (previous.includes(id) ? previous : [...previous, id]));
    }
  }, []);

  const enter = useCallback(
    (id) => {
      setPanel(id);
      play(!!id);
      markVisited(id);
    },
    [play, markVisited]
  );

  useEffect(() => {
    function fullscreen() {
      setExpanded(document.fullscreenElement === stage.current);
    }
    function restore() {
      setCanExpand(!!document.fullscreenEnabled);
      try {
        const found = JSON.parse(sessionStorage.getItem(discoveries));
        if (Array.isArray(found)) {
          setVisited(places.map((place) => place.id).filter((id) => found.includes(id)));
        }
      } catch {
        /* The island also works without browser storage. */
      }
    }
    restore();
    document.addEventListener("fullscreenchange", fullscreen);
    return () => document.removeEventListener("fullscreenchange", fullscreen);
  }, []);

  useEffect(() => {
    if (visited.length) {
      try {
        sessionStorage.setItem(discoveries, JSON.stringify(visited));
      } catch {}
    }
  }, [visited]);

  return (
    <div className="skill-stage" ref={stage}>
      <div className="world" role="region" aria-label="Skill Island" tabIndex={0}>
        <div className="island" ref={field}>
          {sparks.map(([x, y], i) => (
            <i
              className="mote"
              aria-hidden="true"
              key={i}
              style={{ left: x + "%", top: y + "%", animationDelay: -i * 0.73 + "s" }}
            >
              <Sparkle />
            </i>
          ))}
          <Explorer
            field={field}
            paused={!!panel}
            autoTour={autoTour}
            setAutoTour={setAutoTour}
            onEnter={enter}
            onVisit={markVisited}
            visited={visited}
          />
        </div>

        <header className="identity">
          <h3><Sparkle />Skill Island<Sparkle /></h3>
          <p>MD Shohanur Rahman</p>
        </header>

        <button className="progress" onClick={() => enter("map")} aria-label="Open island guide">
          <span className="portrait frame"><Adventurer portrait /></span>
          <span>
            <span className="hearts"><Icon name="heart" /><Icon name="heart" /><Icon name="heart" /></span>
            <span aria-live="polite" className="count">
              <Icon name="star" />
              {visited.length}/{places.length} explored
            </span>
          </span>
        </button>

        <div className="hud-tools">
          <button
            className="frame tour-btn"
            onClick={() => setAutoTour((value) => !value)}
            aria-label={autoTour ? "Pause auto tour" : "Start auto tour"}
            aria-pressed={autoTour}
            title={autoTour ? "Pause tour" : "Auto tour"}
          >
            {autoTour ? <FiPause /> : <FiPlay />}
          </button>
          <button
            className="frame"
            onClick={toggle}
            aria-label={sound ? "Mute sound effects" : "Enable sound effects"}
            aria-pressed={sound}
            title={sound ? "Mute sound" : "Enable sound"}
          >
            {sound ? <FiVolume2 /> : <FiVolumeX />}
          </button>
          {canExpand && (
            <button
              className="frame fullscreen"
              aria-label={expanded ? "Exit fullscreen" : "Enter fullscreen"}
              title={expanded ? "Exit fullscreen" : "Enter fullscreen"}
              onClick={() =>
                expanded ? document.exitFullscreen() : stage.current.requestFullscreen()
              }
            >
              {expanded ? <FiMinimize /> : <FiMaximize />}
            </button>
          )}
        </div>

        <button className="guide frame" onClick={() => enter("map")} aria-label="Controls and quick navigation">
          <span className="keyboard">
            <span className="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>Move
            <i /><kbd>E</kbd>Interact<i /><LuMouse />Click to move
          </span>
          <span className="touch">Tap to move<i />Tap a place for skills</span>
        </button>

        {panel && <Panels categories={categories} id={panel} visited={visited} enter={enter} />}
      </div>
    </div>
  );
}
