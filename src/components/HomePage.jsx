import { useEffect } from 'react'
import './HomePage.css'

function HomePage() {
    useEffect(() => {
        document.title = 'Home'
    }, [])

    return (
        <div className="home-page">
            <div className="home-hero">
                <h1 className="home-title">React Concepts</h1>
                <p className="home-subtitle">A reference guide to core React patterns used in this application</p>
            </div>

            <div className="concepts-grid">
                <div className="concept-card">
                    <div className="concept-icon">🔀</div>
                    <h2>Conditional Rendering</h2>
                    <p>
                        Conditional rendering in React works just like conditions in JavaScript. Use JavaScript operators
                        like <code>if</code>, the ternary operator (<code>condition ? a : b</code>), or the short-circuit
                        operator (<code>&amp;&amp;</code>) to conditionally include JSX elements.
                    </p>
                    <div className="code-block">
                        <pre>{`// Ternary
{isLoggedIn ? <Dashboard /> : <Login />}

// Short-circuit
{hasError && <ErrorMessage />}

// if/else
if (loading) return <Spinner />`}</pre>
                    </div>
                </div>

                <div className="concept-card">
                    <div className="concept-icon">⚡</div>
                    <h2>useEffect</h2>
                    <p>
                        The <code>useEffect</code> hook lets you perform side effects in functional components — such as
                        fetching data, setting up subscriptions, or manually changing the DOM. It runs after every render
                        by default, or only when specified dependencies change.
                    </p>
                    <div className="code-block">
                        <pre>{`useEffect(() => {
  // runs on every render
})

useEffect(() => {
  // runs once on mount
}, [])

useEffect(() => {
  // runs when 'value' changes
}, [value])`}</pre>
                    </div>
                </div>

                <div className="concept-card">
                    <div className="concept-icon">🧭</div>
                    <h2>Routing Components</h2>
                    <p>
                        React Router DOM provides declarative, client-side routing for React applications. Key components:
                    </p>
                    <ul className="concept-list">
                        <li><code>BrowserRouter</code> — Wraps your app to enable routing using the HTML5 history API.</li>
                        <li><code>Routes</code> — Container that renders the first <code>Route</code> that matches the current URL.</li>
                        <li><code>Route</code> — Maps a URL path to a component. Supports nested routes.</li>
                        <li><code>Link</code> — Renders an accessible anchor tag that navigates without a full page reload.</li>
                        <li><code>Outlet</code> — Placeholder inside a parent route where child route components are rendered.</li>
                    </ul>
                    <div className="code-block">
                        <pre>{`<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
    </Route>
  </Routes>
</BrowserRouter>`}</pre>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage
