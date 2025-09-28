import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

function Layout({ children }) {
  return (
    <div className="site">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand">Circle of Care</Link>
          <nav className="nav">
            <Link to="/new" className="nav-link">Add Loved One</Link>
          </nav>
        </div>
      </header>
      <main className="site-main container">
        {children}
      </main>
      <footer className="site-footer">
        <div className="container">With compassion, we stand together.</div>
      </footer>
    </div>
  );
}

function HomePage() {
  return (
    <div>
      <h1 className="page-title">Circle of Care</h1>
      <p className="page-subtitle">Share a photo, name, and message. Offer words of support and prayer.</p>
      <PeopleGrid />
    </div>
  );
}

function NewSubmissionPage() {
  return (
    <div>
      <h1 className="page-title">Add a Loved One</h1>
      <SubmissionForm />
    </div>
  );
}

function PersonPage() {
  return (
    <div>
      <PersonDetail />
    </div>
  );
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new" element={<NewSubmissionPage />} />
        <Route path="/person/:id" element={<PersonPage />} />
      </Routes>
    </Layout>
  );
}

// Components and simple data layer in this file for brevity
// In a larger app, place these in separate files under src/components and src/lib

function getStorage() {
  const key = 'circle_of_care_data_v1';
  const raw = localStorage.getItem(key);
  if (!raw) {
    const initial = { people: [], commentsByPersonId: {} };
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    const fallback = { people: [], commentsByPersonId: {} };
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
}

function setStorage(data) {
  const key = 'circle_of_care_data_v1';
  localStorage.setItem(key, JSON.stringify(data));
}

function addPerson(person) {
  const data = getStorage();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const newPerson = { id, createdAt, ...person };
  data.people.unshift(newPerson);
  setStorage(data);
  return newPerson;
}

function getPeople() {
  const data = getStorage();
  return data.people;
}

function getPerson(id) {
  const data = getStorage();
  return data.people.find(p => p.id === id) || null;
}

function addComment(personId, comment) {
  const data = getStorage();
  const list = data.commentsByPersonId[personId] || [];
  const newComment = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...comment };
  data.commentsByPersonId[personId] = [newComment, ...list];
  setStorage(data);
  return newComment;
}

function getComments(personId) {
  const data = getStorage();
  return data.commentsByPersonId[personId] || [];
}

function PeopleGrid() {
  const [people, setPeople] = React.useState([]);
  React.useEffect(() => {
    setPeople(getPeople());
  }, []);
  if (people.length === 0) {
    return (
      <div className="empty">
        <p>No submissions yet. Be the first to add a loved one.</p>
        <Link to="/new" className="btn">Add Loved One</Link>
      </div>
    );
  }
  return (
    <div className="grid">
      {people.map(p => (
        <PersonCard key={p.id} person={p} />
      ))}
    </div>
  );
}

function PersonCard({ person }) {
  return (
    <Link to={`/person/${person.id}`} className="card">
      <div className="card-image-frame">
        <img src={person.photoUrl} alt={person.name} className="card-image" />
      </div>
      <div className="card-body">
        <div className="card-name">{person.name}</div>
        {person.message ? <div className="card-message">{person.message}</div> : null}
      </div>
    </Link>
  );
}

function SubmissionForm() {
  const navigate = useNavigateSafe();
  const [name, setName] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [photoUrl, setPhotoUrl] = React.useState('');
  const [error, setError] = React.useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please enter a name.');
      return;
    }
    if (!photoUrl.trim()) {
      setError('Please provide a photo URL.');
      return;
    }
    const person = addPerson({ name: name.trim(), message: message.trim(), photoUrl: photoUrl.trim() });
    navigate(`/person/${person.id}`);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      <label className="label">
        <span className="label-text">Name</span>
        <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Their full name" />
      </label>
      <label className="label">
        <span className="label-text">Short message (optional)</span>
        <textarea className="textarea" value={message} onChange={e => setMessage(e.target.value)} placeholder="A few words about their situation" rows={3} />
      </label>
      <label className="label">
        <span className="label-text">Photo URL</span>
        <input className="input" value={photoUrl} onChange={e => setPhotoUrl(e.target.value)} placeholder="Link to a hosted image (jpg, png)" />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn">Add Loved One</button>
        <Link to="/" className="btn btn-secondary">Cancel</Link>
      </div>
    </form>
  );
}

function useNavigateSafe() {
  const navigate = require('react-router-dom').useNavigate();
  return navigate;
}

function PersonDetail() {
  const { id } = require('react-router-dom').useParams();
  const navigate = require('react-router-dom').useNavigate();
  const [person, setPerson] = React.useState(null);
  const [comments, setComments] = React.useState([]);

  React.useEffect(() => {
    setPerson(getPerson(id));
    setComments(getComments(id));
  }, [id]);

  if (!person) {
    return (
      <div className="empty">
        <p>We couldn't find that person.</p>
        <button className="btn" onClick={() => navigate('/')}>Back home</button>
      </div>
    );
  }

  function handleAddComment({ author, text }) {
    addComment(id, { author, text });
    setComments(getComments(id));
  }

  return (
    <div className="person-detail">
      <div className="person-card">
        <div className="person-photo-frame">
          <img src={person.photoUrl} alt={person.name} className="person-photo" />
        </div>
        <div className="person-info">
          <h1 className="person-name">{person.name}</h1>
          {person.message ? <p className="person-message">{person.message}</p> : null}
        </div>
      </div>

      <section className="comments-section">
        <h2 className="section-title">Messages of Support</h2>
        <CommentForm onSubmit={handleAddComment} />
        <CommentList comments={comments} />
      </section>
    </div>
  );
}

function CommentForm({ onSubmit }) {
  const [author, setAuthor] = React.useState('');
  const [text, setText] = React.useState('');
  const [error, setError] = React.useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!text.trim()) {
      setError('Please write a supportive message.');
      return;
    }
    const safeAuthor = author.trim() || 'Anonymous';
    onSubmit({ author: safeAuthor, text: text.trim() });
    setAuthor('');
    setText('');
  }

  return (
    <form className="form comment-form" onSubmit={handleSubmit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      <div className="form-grid">
        <input className="input" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Your name (optional)" />
        <input className="input" value={text} onChange={e => setText(e.target.value)} placeholder="Leave a supportive message or prayer" />
        <button type="submit" className="btn">Send</button>
      </div>
    </form>
  );
}

function CommentList({ comments }) {
  if (!comments || comments.length === 0) {
    return <p className="muted">No messages yet. Your words can make a difference.</p>;
  }
  return (
    <ul className="comment-list">
      {comments.map(c => (
        <li key={c.id} className="comment">
          <div className="comment-meta">
            <span className="comment-author">{c.author}</span>
            <span className="comment-date">{new Date(c.createdAt).toLocaleString()}</span>
          </div>
          <div className="comment-text">{c.text}</div>
        </li>
      ))}
    </ul>
  );
}

export default App;
