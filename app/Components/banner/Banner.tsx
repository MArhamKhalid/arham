import DotsBackground from "../background animations/Background";
type BannerProps = {
  // bannerStyle: string;
  heading: string;
  subheading?: string;
  textColor: string;
};

const Banner = ({ heading, subheading, textColor }: BannerProps) => {
  return (
    <>
    {/* <DotsBackground/> */}
    <div className={`banner w-full pt-35 pb-15 3xs:pt-40 2xs:pt-50 sm:pt-55 md:pt-65 md:pb-20  lmd:pt-70 lg:p-0 8xl:pt-30 lg:h-[700px] flex flex-col justify-center items-center bg-[var(--background)]  relative px-4 lg:px-25`}>
      <DotsBackground/>
      <h1 className={`text-4xl 4xs:text-5xl 2xs:text-6xl xs:text-7xl lg:text-[120px] text-[var(--text-color)] font-extrabold z-1 ${textColor}`}>{heading}</h1>
      {subheading && (
        <p className={`text-base 4xs:text-lg 3xs:text-xl 2xs:text-2xl xs:text-3xl lg:text-4xl xs:mt-3 opacity-80 text-[var(--text-color)] font-medium z-1 ${textColor}`}>{subheading}</p>
      )}
    </div>
    </>
  );
};

export default Banner;