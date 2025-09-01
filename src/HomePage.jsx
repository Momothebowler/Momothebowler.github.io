// src/components/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from './hooks/useDocumentTitle.js';

function HomePage() {
    useDocumentTitle('Home - My App');
    return (
        <div>
        <h2>Welcome to My Website!</h2>
        <p>This is the home page. Explore our site to learn more about what we do.</p>
        <Link to="/about">Go to the About Page</Link>
        </div>
    );
}

export default HomePage;