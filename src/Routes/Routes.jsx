import React from "react";
import { createBrowserRouter } from "react-router";
import Layout from '../Page/Layout/Layout';
import Home from '../Page/Home/Home';
import Error from "../Page/Error/Error";

// Secondary pages are code-split; Layout provides the Suspense boundary.
const AllProjects = React.lazy(() => import('../Page/Projects/AllProjects'));
const ConceptProjectPage = React.lazy(() => import('../Page/Projects/ConceptProjectPage'));
const CaseStudyPage = React.lazy(() => import('../Page/Projects/CaseStudyPage'));

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'projects',
                Component: AllProjects
            },
            {
                path: 'projects/:slug',
                Component: CaseStudyPage
            },
            {
                path: 'concepts/:slug',
                Component: ConceptProjectPage
            },
            {
                path: '*',
                Component: Error
            }
        ]
    },
]);
