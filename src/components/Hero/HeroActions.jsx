import PrimaryButton from "../Button/PrimaryButton";

const HeroActions = () => {
  return (
    <div className="flex gap-4  justify-center  ">
      <PrimaryButton>
        Contact Me
      </PrimaryButton>

      <PrimaryButton variant="secondary">
        View Projects
      </PrimaryButton>
    </div>
  );
};

export default HeroActions;
