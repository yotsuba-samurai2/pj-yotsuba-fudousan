import styles from "./SceneLight.module.css";

type Scene = "hill" | "window" | "work";

/** The added light follows the photographed window frames in both crops. */
function WindowLights() {
  return (
    <svg
      className={styles.street}
      viewBox="0 0 1000 540"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="currentColor"
    >
      <g>
            <path d="M755 277l4 1v20l-4-1zM760 278l3 1v19h-3z" />
            <path opacity=".7" d="M562 145h3v5h-3zM566 145h4v5h-4zM828 218h2v10h-2z" />
            <path d="M201 136h5v7h-5zM207 136h3v7h-3zM418 107h5v7h-5z" />
      </g>
      <g>
            <path d="M664 177h3v6h-3zM668 177h4v6h-4zM697 154h5v5h-5zM705 154h2v5h-2z" />
            <path opacity=".66" d="M246 211h7v12h-7zM254 211h5v12h-5zM90 124h7v6h-7z" />
            <path d="M827 181h5v4h-5zM803 168h4v4h-4zM808 168h3v4h-3z" />
      </g>
      <g>
            <path opacity=".78" d="M145 348l28-1v50l-28 3zM179 347l31-2v49l-31 2z" />
            <path d="M600 162h4v5h-4zM618 151h4v4h-4zM650 142h3v4h-3zM809 195h3v6h-3zM69 87h4v4h-4z" />
            <path opacity=".65" d="M593 332l8-2v14h-14v-7zM607 329h11l4 7v8h-15z" />
      </g>
    </svg>
  );
}

export function SceneLight({ scene }: { scene: Scene }) {
  return (
    <span className={styles.light} data-scene={scene} aria-hidden="true">
      <span className={styles.plate} />
      {scene === "hill" && <WindowLights />}
    </span>
  );
}
