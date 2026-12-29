import * as React from "react";

import type { HeadFC, PageProps } from "gatsby";

import Layout from "../components/layout";

import { Seo } from "../components/seo";

import * as projectsStyles from "../styles/modules/pages/projects.module.scss";

const ProjectsPage: React.FC<PageProps> = () => {
    return (
        <Layout>
            <div className={projectsStyles.projects}>
                <div>
                    <h1>Pagina komt binnenkort</h1>
                </div>
            </div>
        </Layout>
    );
};

export default ProjectsPage;

export const Head: HeadFC = () => <Seo title="Projecten" pathname="/projecten/" description="" />;
