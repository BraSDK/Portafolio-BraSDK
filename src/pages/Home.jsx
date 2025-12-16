import { motion } from "motion/react";

function Home() {
  return (
    <section className="home">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Hola, soy Bryan 👋
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Frontend & Backend Developer
      </motion.p>
    </section>
  );
}

export default Home;
