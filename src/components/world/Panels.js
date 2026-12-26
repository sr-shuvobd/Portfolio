import { useLayoutEffect, useRef } from "react";
import { FiArrowRight, FiCheck, FiMap, FiX } from "react-icons/fi";
import { places } from "./island";
import { Icon } from "./Sprites";
import "./panels.css";

export default function Panels({ id, categories, enter, visited }) {
  const dialog = useRef(null);
  const category = categories.find(item => item.id === id);
  useLayoutEffect(() => {
    const element = dialog.current;
    const game = element.closest(".world");
    element.showModal();
    return () => {
      element.close();
      game.focus({ preventScroll: true });
    };
  }, []);
  useLayoutEffect(() => {
    dialog.current.scrollTop = 0;
    dialog.current.querySelector(".close-panel").focus({ preventScroll: true });
  }, [id]);

  return (
    <dialog className="panel" ref={dialog} aria-labelledby="panel-heading"
      onCancel={event => { event.preventDefault(); enter(null); }}
      onClick={event => { if (event.target === dialog.current) enter(null); }}>
      <div>
        <header>
          <h3 id="panel-heading">
            {category ? <Icon name={id} /> : <FiMap />}
            {category?.title ?? "Island Guide"}
          </h3>
          <button onClick={() => enter(null)} className="close-panel" aria-label="Close"><FiX /></button>
        </header>
        <div className="content">
          {category ? (
            <>
              <p>{category.description}</p>
              <ul className="skill-group">
                {category.skills.map(skill => <li key={skill.name}>{skill.icon}{skill.name}</li>)}
              </ul>
            </>
          ) : (
            <>
              <p>Tap the ground to walk or select a landmark to see my skills. On a keyboard, use WASD to move and E to enter.</p>
              <div className="guide-links">
                {places.map(place => (
                  <button key={place.id} onClick={() => enter(place.id)}>
                    <Icon name={place.id} />{place.name}
                    {visited.includes(place.id) ? <FiCheck color="#82e9b6" aria-label="Visited" /> : <FiArrowRight />}
                  </button>
                ))}
              </div>
            </>
          )}
          {visited.length === places.length && <p className="complete"><Icon name="star" /> All four skill areas explored!</p>}
        </div>
        <footer>
          {category && <button onClick={() => enter("map")}><FiMap /> Island Guide</button>}
          <button onClick={() => enter(null)}>Back to island <FiArrowRight /></button>
        </footer>
      </div>
    </dialog>
  );
}
