type BannerProps = {
  bannerStyle: string;
  heading: string;
  subheading?: string;
  textColor: string;
};

const Banner = ({bannerStyle, heading, subheading, textColor }: BannerProps) => {
  return (
    <section className={`banner w-full h-[25vh] 2xs:h-[50vh] lg:h-[60vh] flex flex-col justify-center items-center md:items-start ${bannerStyle} text-[var(--text-color)] relative px-4 lg:px-25`}>
      <h1 className={`text-xl 4xs:text-3xl 2xs:text-6xl xs:text-7xl lg:text-[120px] font-bold 2xs:mt-20 sm:mt-0 ${textColor}`}>{heading}</h1>
      {subheading && (
        <p className={`text-base 4xs:text-lg 3xs:text-xl 2xs:text-2xl xs:text-3xl lg:text-4xl xs:mt-3 opacity-80 font-medium ${textColor}`}>{subheading}</p>
      )}
    </section>
  );
};

export default Banner;