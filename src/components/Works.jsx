import { motion } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  project_link,
  imageFit,
}) => {
  const isLive = project_link && project_link !== source_code_link;
  const mainLink = isLive ? project_link : source_code_link;

  return (
    <motion.article
      variants={fadeIn("up", "spring", index * 0.08, 0.5)}
      className="group relative flex flex-col overflow-hidden border border-white/[0.07] bg-bg-card/40 hover:border-accent/30 transition-colors duration-500 min-w-0"
    >
      <div className="relative overflow-hidden h-52">
        <a
          href={mainLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
              imageFit || "object-center"
            }`}
          />
        </a>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-90" />
        {isLive ? (
          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-bg/70 backdrop-blur border border-white/10 px-2.5 py-1 text-[11px] font-medium text-text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Live
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display font-semibold text-text-primary text-lg sm:text-xl break-words">
          <a
            href={mainLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            {name}
          </a>
        </h3>
        <p className="font-body text-text-secondary text-sm mt-2 leading-relaxed break-words">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag.name}
              className="text-[11px] font-medium tracking-wide text-text-muted"
            >
              #{tag.name}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-5 flex flex-wrap gap-2">
          {isLive ? (
            <a
              href={project_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-bg hover:opacity-90 transition-opacity"
              aria-label={`Open ${name} live site`}
            >
              Live site <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          <a
            href={source_code_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-text-primary hover:border-accent/50 transition-colors"
            aria-label={`${name} source code on GitHub`}
          >
            <img src={github} alt="" className="w-3.5 h-3.5" />
            Code
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionLabel}>Selected work</p>
        <h2 className={styles.sectionHeadText}>
          Projects that
          <span className="text-text-secondary"> shipped.</span>
        </h2>
      </motion.div>
      <motion.p
        variants={fadeIn("", "", 0.1, 0.5)}
        className="font-body text-text-secondary text-sm sm:text-base max-w-xl leading-relaxed mt-5"
      >
        Product, tools, and experiments — from expense trackers people use daily
        to games built for a room full of friends.
      </motion.p>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 min-w-0">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
