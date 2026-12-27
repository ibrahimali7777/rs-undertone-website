import Icon from "./Icon";

const looks = {
  // square with a light blue shine
  small: ["size-5.5 rounded-[7px] bg-[linear-gradient(160deg,#ffffff_0%,#d8f4ff_100%)] text-ink", 12],
  round: ["size-5 rounded-full bg-ice text-ink", 12],
  large: [
    "size-9.5 rounded-xl bg-ice text-coal shadow-[0_1px_2px_rgba(10,37,64,0.05),0_10px_18px_-10px_rgba(32,170,150,0.7)]",
    18,
  ],
};

/** Tick in a small box, used in lists. */
export default function Check({ look = "small" }) {
  const [box, size] = looks[look];
  return (
    <span className={`flex shrink-0 items-center justify-center outline -outline-offset-1 outline-sky ${box}`}>
      <Icon name="check" size={size} />
    </span>
  );
}
