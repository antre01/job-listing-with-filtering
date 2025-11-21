import { useState } from "react";
import data from "./data.json";
import "../../dist/style.css";
import removeIcon from "./assets/icon-remove.svg";

function App() {
  const [filters, setFilters] = useState([]);

  function handleAddFilter(tag) {
    if (!filters.includes(tag)) {
      setFilters([...filters, tag]);
    }
  }

  function handleRemoveFilter(tag) {
    setFilters(filters.filter((f) => f !== tag));
  }

  function handleClearAll() {
    setFilters([]);
  }

  const filteredJobs = data.filter((job) => {
    if (filters.length === 0) return true;

    const allTags = [job.role, job.level, ...job.languages, ...job.tools];

    return filters.every((filter) => allTags.includes(filter));
  });

  const mainClass = filters.length > 0 ? "has-filters" : "";

  return (
    <>
      {filters.length > 0 && (
        <div className="filter-panel">
          <div className="filter-tags">
            {filters.map((filter) => (
              <div className="filter-item" key={filter}>
                <span>{filter}</span>

                <button onClick={() => handleRemoveFilter(filter)}>
                  <img src={removeIcon} alt="remove icon" />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => handleClearAll()} className="clear-button">
            Clear
          </button>
        </div>
      )}

      <main className={mainClass}>
        <div className="cards-container">
          {filteredJobs.map((job) => (
            <div
              className={`card ${job.featured ? "featured" : ""}`}
              key={job.id}
            >
              <section className="left">
                <img src={job.logo} alt={job.company} />

                <div className="card-content">
                  <div className="company">
                    <h3>{job.company}</h3>
                    {job.new && <span className="badge new">NEW!</span>}
                    {job.featured && (
                      <span className="badge featured">FEATURED</span>
                    )}
                  </div>
                  <h2>{job.position}</h2>

                  <div className="details">
                    <p>{job.postedAt}</p> • <p>{job.contract}</p> •{" "}
                    <p>{job.location}</p>
                  </div>
                </div>
              </section>

              <div className="tags">
                <button onClick={() => handleAddFilter(job.role)}>
                  {job.role}
                </button>
                <button onClick={() => handleAddFilter(job.level)}>
                  {job.level}
                </button>
                {job.languages.map((lang) => (
                  <button key={lang} onClick={() => handleAddFilter(lang)}>
                    {lang}
                  </button>
                ))}
                {job.tools.map((tool) => (
                  <button key={tool} onClick={() => handleAddFilter(tool)}>
                    {tool}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
