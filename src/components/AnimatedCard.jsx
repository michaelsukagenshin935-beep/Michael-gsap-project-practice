import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AnimatedCard() {
  const card = useRef(null);
  const title = useRef(null);
  const text = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(card.current, {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "power3.out"
      });

      gsap.from(title.current, {
        opacity: 0,
        y: 20,
        delay: 0.5
      });

      gsap.from(text.current, {
        opacity: 0,
        y: 20,
        delay: 0.8
      });

      gsap.from(button.current, {
        opacity: 0,
        y: 20,
        delay: 1.1
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div style={styles.container}>
      <div ref={card} style={styles.card}>
        <h2 ref={title} style={styles.title}>Welcome</h2>

        <p ref={text} style={styles.text}>
         Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>

        <button ref={button} style={styles.button}>
          Click Me
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5"
  },

  card: {
    background: "white",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
    textAlign: "center",
    width: "320px",
    color: "#222"
  },

  title: {
    marginBottom: "10px",
    fontSize: "22px",
    color: "#000"
  },

  text: {
    marginBottom: "15px",
    fontSize: "14px",
    lineHeight: "1.5",
    color: "#444"
  },

  button: {
    marginTop: "10px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    background: "#333",
    color: "white",
    cursor: "pointer"
  }
};