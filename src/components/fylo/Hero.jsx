import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={styles.container}>
      <img className={styles.image} src="/illustration-intro.png" alt="" />
      <h1>All your files in one secure location, accessible anywhere.</h1>

      <p>
        Fylo stores all your most important files in one secure location. Access them wherever you
        need, share and collaborate with friends family, and co-workers.
      </p>

      <button>Get Started</button>
    </div>
  );
};

export default Hero;
