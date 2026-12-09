import { useState } from 'react';
import { ChevronDown, Code2, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import '../projects.css';

const categories = [...new Set(projects.map(({ category }) => category))];
const artStyles = ['map', 'signal', 'workbench', 'grid'];
const artByAccent = new Map([
  ['pine', 'map'], ['ocean', 'signal'], ['sunflower', 'workbench'], ['plum', 'grid'],
]);

function validLink(value) {
  if (typeof value !== 'string' || !value.trim()) return null;

  try {
    const url = new URL(value, 'https://portfolio.invalid');
    if (url.protocol === 'https:' || url.protocol === 'http:') return value;
  } catch {
    return null;
  }

  return null;
}

function ProjectArt({ project, index }) {
  const style = artByAccent.get(project.accent) ?? artStyles[index % artStyles.length];
  const tint = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(project.accent) ? project.accent : undefined;

  return (
    <div
      className={`project-art project-art--${style}`}
      style={tint ? { '--project-art-tint': tint } : undefined}
      aria-hidden="true"
    >
      <div className="project-art__frame">
        <div className="project-art__toolbar"><i /><i /><i /></div>
        <div className="project-art__workspace">
          <span /><span /><span /><span /><span />
        </div>
      </div>
      <div className="project-art__corners" />
    </div>
  );
}

function ProjectLink({ href, destination, project, onEvent, children }) {
  if (!href) return null;

  const external = /^(https?:)?\/\//i.test(href.trim());

  return (
    <a
      className="project-link"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={() => onEvent?.('project_open', { id: project.id, destination })}
      aria-label={`${destination === 'github' ? 'GitHub repository' : 'Live demo'} for ${project.title}${external ? ' (opens in a new tab)' : ''}`}
    >
      {children}
    </a>
  );
}

function ProjectCard({ project, index, onEvent }) {
  const source = validLink(project.githubUrl);
  const demo = validLink(project.demoUrl);
  const hasLinks = Boolean(source || demo);

  return (
    <article className="project-card" style={{ '--project-order': index % artStyles.length }}>
      <ProjectArt project={project} index={index} />
      <div className="project-card__content">
        <p className="project-card__category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__tags" aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {project.highlights?.length > 0 && (
          <details className="project-notes">
            <summary>Project notes <ChevronDown size={15} aria-hidden="true" /></summary>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </details>
        )}
        {hasLinks && (
          <div className="project-card__links">
            <ProjectLink href={source} destination="github" project={project} onEvent={onEvent}>
              <Code2 size={16} aria-hidden="true" /> GitHub
            </ProjectLink>
            <ProjectLink href={demo} destination="demo" project={project} onEvent={onEvent}>
              <ExternalLink size={16} aria-hidden="true" /> Live demo
            </ProjectLink>
          </div>
        )}
        {!hasLinks && project.sample && <p className="project-card__sample">Sample project</p>}
      </div>
    </article>
  );
}

export default function Projects({ onEvent } = {}) {
  const [category, setCategory] = useState(null);
  const visible = projects.filter((project) => category === null || project.category === category);

  function selectCategory(nextCategory) {
    if (nextCategory === category) return;
    setCategory(nextCategory);
    onEvent?.('project_filter', { category: nextCategory ?? 'all' });
  }

  return (
    <div className="project-showcase">
      <div className="project-tools">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {[null, ...categories].map((option) => (
            <button
              type="button"
              key={option ?? '__all-projects__'}
              className="project-filter"
              aria-pressed={category === option}
              aria-controls="project-results"
              onClick={() => selectCategory(option)}
            >
              {option ?? 'All projects'}
              {category === option && <ChevronDown size={13} aria-hidden="true" />}
            </button>
          ))}
        </div>
        <p className="project-count" role="status">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>
      </div>
      <div className="project-grid" id="project-results">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={projects.indexOf(project)}
            onEvent={onEvent}
          />
        ))}
      </div>
    </div>
  );
}
