import { motion } from "motion/react";

function ProjectCard({ title, description }) {
  return (
    <motion.article
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="project-card"
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.article>
  );
}

export default ProjectCard;
