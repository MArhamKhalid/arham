type BannerProps = {
  bannerStyle: string;
  heading: string;
  subheading?: string;
  textColor: string;
};

const Banner = ({bannerStyle, heading, subheading, textColor }: BannerProps) => {
  return (
    <section className={`banner w-full h-[300px] lg:h-[60vh] flex flex-col justify-center items-center text-center md:items-start ${bannerStyle} text-[var(--text-color)] relative px-4 lg:px-25`}>
      <h1 className={`text-4xl 4xs:text-5xl 2xs:text-6xl xs:text-7xl lg:text-[120px] font-extrabold ${textColor}`}>{heading}</h1>
      {subheading && (
        <p className={`text-base 4xs:text-lg 3xs:text-xl 2xs:text-2xl xs:text-3xl lg:text-4xl xs:mt-3 opacity-80 font-medium ${textColor}`}>{subheading}</p>
      )}
    </section>
  );
};

export default Banner;