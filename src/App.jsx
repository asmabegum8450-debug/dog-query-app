import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchBreedById, fetchBreeds, fetchFacts, fetchGroups } from './api.js';

function QueryStatus({ query, loadingText, errorTitle, children }) {
  if (query.isPending) {
    return (
      <div className="status-card loading" role="status">
        <span className="spinner" aria-hidden="true"></span>
        <p>{loadingText}</p>
      </div>
    );
  }

  if (query.isError) {
    return (
      <div className="status-card error" role="alert">
        <strong>{errorTitle}</strong>
        <p>{query.error.message}</p>
      </div>
    );
  }

  if (query.isSuccess) {
    return children;
  }

  return null;
}

function BreedList({ breeds, selectedBreedId, onSelectBreed }) {
  return (
    <div className="breed-grid">
      {breeds.map((breed) => (
        <button
          className={breed.id === selectedBreedId ? 'breed-card selected' : 'breed-card'}
          key={breed.id}
          onClick={() => onSelectBreed(breed.id)}
          type="button"
        >
          <span className="breed-name">{breed.attributes.name}</span>
          <span className="breed-meta">Click for details</span>
        </button>
      ))}
    </div>
  );
}

function BreedDetails({ breedId }) {
  const detailQuery = useQuery({
    queryKey: ['breed', breedId],
    queryFn: () => fetchBreedById(breedId),
    enabled: Boolean(breedId),
  });

  if (!breedId) {
    return <p className="empty-message">Choose a breed to see its full profile.</p>;
  }

  return (
    <QueryStatus query={detailQuery} loadingText="Loading breed details..." errorTitle="Could not load breed details">
      <BreedProfile breed={detailQuery.data} />
    </QueryStatus>
  );
}

function BreedProfile({ breed }) {
  const attributes = breed?.attributes ?? {};
  const life = attributes.life ?? {};
  const maleWeight = attributes.male_weight ?? {};
  const femaleWeight = attributes.female_weight ?? {};

  return (
    <article className="details-card">
      <h2>{attributes.name}</h2>
      <p>{attributes.description || 'No description is available for this breed.'}</p>

      <dl className="details-list">
        <div>
          <dt>Life span</dt>
          <dd>{formatRange(life.min, life.max, 'years')}</dd>
        </div>
        <div>
          <dt>Male weight</dt>
          <dd>{formatRange(maleWeight.min, maleWeight.max, 'kg')}</dd>
        </div>
        <div>
          <dt>Female weight</dt>
          <dd>{formatRange(femaleWeight.min, femaleWeight.max, 'kg')}</dd>
        </div>
        <div>
          <dt>Hypoallergenic</dt>
          <dd>{attributes.hypoallergenic ? 'Yes' : 'No'}</dd>
        </div>
      </dl>
    </article>
  );
}

function FactsSection() {
  const factsQuery = useQuery({
    queryKey: ['facts'],
    queryFn: fetchFacts,
  });

  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Dog facts</p>
        <h2>Random facts from the Dog API</h2>
      </div>
      <QueryStatus query={factsQuery} loadingText="Fetching dog facts..." errorTitle="Could not load dog facts">
        <ul className="fact-list">
          {factsQuery.data.map((fact) => (
            <li key={fact.id}>{fact.attributes.body}</li>
          ))}
        </ul>
      </QueryStatus>
    </section>
  );
}

function GroupsSection() {
  const groupsQuery = useQuery({
    queryKey: ['groups'],
    queryFn: fetchGroups,
  });

  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Breed groups</p>
        <h2>Dog groups</h2>
      </div>
      <QueryStatus query={groupsQuery} loadingText="Loading dog groups..." errorTitle="Could not load dog groups">
        <div className="group-grid">
          {groupsQuery.data.map((group) => (
            <article className="group-card" key={group.id}>
              <h3>{group.attributes.name}</h3>
              <p>ID: {group.id}</p>
            </article>
          ))}
        </div>
      </QueryStatus>
    </section>
  );
}

function formatRange(min, max, unit) {
  if (min && max) return `${min}–${max} ${unit}`;
  if (min) return `${min}+ ${unit}`;
  if (max) return `Up to ${max} ${unit}`;
  return 'Not listed';
}

export default function App() {
  const [selectedBreedId, setSelectedBreedId] = useState('');

  const breedsQuery = useQuery({
    queryKey: ['breeds'],
    queryFn: fetchBreeds,
  });

  const sortedBreeds = useMemo(() => {
    if (!breedsQuery.data) return [];
    return [...breedsQuery.data].sort((a, b) =>
      a.attributes.name.localeCompare(b.attributes.name)
    );
  }, [breedsQuery.data]);

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">TanStack Query Assignment</p>
        <h1>Dog Data Explorer</h1>
        <p>
          This app fetches breeds, breed details, random facts, and breed groups from the Dog API using TanStack Query.
        </p>
      </header>

      <section className="panel two-column">
        <div>
          <div className="section-heading">
            <p className="eyebrow">Part 1 and 2</p>
            <h2>Dog breeds</h2>
          </div>
          <QueryStatus query={breedsQuery} loadingText="Loading dog breeds..." errorTitle="Could not load dog breeds">
            <BreedList breeds={sortedBreeds} selectedBreedId={selectedBreedId} onSelectBreed={setSelectedBreedId} />
          </QueryStatus>
        </div>

        <aside className="details-panel">
          <div className="section-heading">
            <p className="eyebrow">Part 3</p>
            <h2>Breed details</h2>
          </div>
          <BreedDetails breedId={selectedBreedId} />
        </aside>
      </section>

      <FactsSection />
      <GroupsSection />
    </main>
  );
}
