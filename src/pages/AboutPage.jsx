// src/components/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function AboutPage() {
    useDocumentTitle('About - My App');
    return (
        <div>
        <h2>About Our Company</h2>
        <p>We are a team of dedicated professionals committed to providing the best service.</p>
        <Link to="/">Go back to the Home Page</Link>
        </div>
    );
}

export default AboutPage;