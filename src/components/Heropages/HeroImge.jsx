import img2 from '../Button/img2.png';

const HeroImage = () => {
  return (
    <div className="w-full flex justify-center absolute bottom-0 ">
      <img
        src={img2}
        alt="hero"
        className=" w-75 h-100 rounded-2xl object-contain"
      />
    </div>
  );
};

export default HeroImage;
