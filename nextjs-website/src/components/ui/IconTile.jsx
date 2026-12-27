import Icon from "./Icon";

/** Icon in a light square, used on cards. */
export default function IconTile({ icon, raised = false }) {
  return (
    <span
      className={`flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-[linear-gradient(160deg,#ffffff_0%,#d8f4ff_100%)] text-ink outline -outline-offset-1 outline-sky ${raised ? "shadow-icon" : ""}`}
    >
      <Icon name={icon} />
    </span>
  );
}
