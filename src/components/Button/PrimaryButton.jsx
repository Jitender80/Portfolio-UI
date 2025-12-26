const PrimaryButton = ({ children, variant = "primary" }) => {
  const base =
    "px-10 py-3  rounded-xl text-sm font-medium transition active:scale-95";

  const styles =
    variant === "primary"
      ? "bg-black  shadow-2xs text-white hover:bg-black/80"
      : "border shadow-2xs  border-black border-2 text-black hover:bg-black hover:text-white";

  return (
    <button type="button" className={`${base} ${styles}`}>
      {children}
    </button>
  );
};

export default PrimaryButton;
