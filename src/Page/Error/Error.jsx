import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi2';
import usePageMeta from '../../hooks/usePageMeta';

const Error = () => {
    usePageMeta({ title: 'Page not found', noindex: true });
    return (
        <section className="container-x flex min-h-[80vh] flex-col items-center justify-center py-32 text-center">
            <p className="text-sm font-bold text-primary">404</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-base-content md:text-5xl">
                Page not found
            </h1>
            <p className="lead mt-4 max-w-xl">
                Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/" className="btn-brand">
                    <HiArrowLeft className="h-4 w-4" /> Back to home
                </Link>
                <Link to="/projects" className="btn-ghost-brand">
                    View projects
                </Link>
            </div>
        </section>
    );
};

export default Error;
