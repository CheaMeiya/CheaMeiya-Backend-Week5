import { useEffect, useState } from 'react';

export default function ArticleFilter() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedJournalist, setSelectedJournalist] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    const res = await fetch('http://localhost:5000/articles');
    const data = await res.json();
    setArticles(data);
  };

  const fetchJournalists = async () => {
    // Fetch journalists from the API
    const res = await fetch('http://localhost:5000/journalists');
    const data = await res.json();
    setJournalists(data);
  };

  const fetchCategories = async () => {
    // Fetch categories from the API
    const res = await fetch('http://localhost:5000/categories');
    const data = await res.json();
    setCategories(data);
  }

  const applyFilters = async () => {
    let url = 'http://localhost:5000/articles';

    const params = [];

    if (selectedJournalist) {
      params.push(`journalistId=${selectedJournalist}`);
    }

    if (selectedCategory) {
      params.push(`categoryId=${selectedCategory}`);
    }

    if (params.length > 0) {
      url += '?' + params.join('&');
    }

    const res = await fetch(url);
    const data = await res.json();
    setArticles(data);
  };

  const resetFilters = () => {
    setSelectedJournalist('');
    setSelectedCategory('');
    fetchArticles();
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select
          id="journalistFilter"
          value={selectedJournalist}
          onChange={(e) => setSelectedJournalist(e.target.value)}
        >
          <option value="">All Journalists</option>
          {journalists.map(j => (
            <option key={j.id} value={j.id}>
              {j.name}
            </option>
          ))}
        </select>

        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select
          id="categoryFilter"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <button onClick={applyFilters}>
          Apply Filters
        </button>

        <button onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}