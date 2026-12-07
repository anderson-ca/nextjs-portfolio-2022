const About = () => {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className={`
        relative flex h-[90vh] overflow-hidden bg-panel max-desktop:items-center max-tablet:justify-center
        max-tablet:pr-[10vw] max-tablet:pl-[30vw] tablet:max-desktop:px-[5%] desktop:justify-center
      `}
    >
      <div className="flex flex-col max-tablet:items-center max-tablet:gap-6 tablet:max-desktop:h-[50vh] desktop:max-w-[70vw] desktop:flex-row desktop:gap-8 desktop:py-[5vh]">
        <h2
          id="about-title"
          className={`
            font-display text-[4.5rem] text-accent tablet:text-[5rem] tablet:max-desktop:basis-[30%]
            desktop:self-center desktop:text-end desktop:leading-[9rem] desktop:tracking-[0.6rem]
          `}
        >
          Howdy! I&apos;m Anderson
        </h2>
        <p className="m-4 text-[1.2rem] leading-6 text-copy tablet:m-0 tablet:text-[clamp(1.1rem,1.2vw,2rem)] tablet:leading-8 tablet:font-extralight tablet:tracking-[0.2rem] desktop:self-center desktop:text-[clamp(1.2rem,1.5vw,2.2rem)] desktop:leading-10">
          I am a software developer located in Austin, TX. I have 3+ years of
          experience planning and building production-grade software. But, most
          of all, I am passionate about beautiful design.
          <br />
          <br />
          I enjoy incorporating animations, vibrant colors, and unique layout
          patterns into my work.
          <br />
          <br />
          Thanks for stopping by! Checkout my{" "}
          <a
            href={
              "https://drive.google.com/drive/folders/1gXb699rp_gRvZISzFLq2thSYJaIp8Y3Z?usp=sharing"
            }
            className={`
              px-2 font-display text-accent hover:text-accent-active focus-visible:outline-2
              focus-visible:outline-offset-2 focus-visible:outline-accent
            `}
            target="_blank"
            rel="noreferrer"
          >
            RESUME
          </a>
          🐶
        </p>
      </div>
    </section>
  );
};

export default About;
