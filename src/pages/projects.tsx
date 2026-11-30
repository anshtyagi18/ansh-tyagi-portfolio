import { NextSeo } from "next-seo";

import ProjectCard from "@/components/projects/project-card";
import { PROJECTS_CARD } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Projects() {
  return (
    <>
      <NextSeo
        title="Projects by Ansh Tyagi - Data Analyst Portfolio"
        description="Explore data analytics projects by Ansh Tyagi, including COVID-19 India Analytics, Netflix Global Catalog Trends Dashboard, Insight IQ Platform, and Interactive Web Portfolio."
        canonical={`${siteMetadata.siteUrl}/projects`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/projects`,
          title: "Discover Projects by Ansh Tyagi - Data Analyst",
          description:
            "Explore a showcase of data analytics projects crafted by Ansh Tyagi. Witness exploratory data analysis, dashboard design, SQL queries, and predictive modeling.",
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              alt: "Ansh Tyagi - Portfolio Image",
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            property: "keywords",
            content:
              "Ansh Tyagi, Projects, Data Analytics, Python, SQL, Power BI, Advanced Excel, Dashboards, EDA, COVID Tracker, Netflix Analysis, Insight IQ",
          },
        ]}
      />
      <section className="mx-auto mb-40 mt-6 w-full gap-20 px-6 sm:mt-12 sm:px-14 md:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-semibold text-foreground md:text-4xl">
            Projects
          </h1>
          <div className="my-2">
            <span className="text-sm text-muted-foreground">
              Here are some of the analytical and data projects I&apos;d like to
              share
            </span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-2">
            {PROJECTS_CARD.map((card, index) => (
              <ProjectCard key={index} {...card} />
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-5xl text-center text-foreground md:mt-28">
            <span className="text-xl font-bold md:text-2xl">
              I am currently developing new analytics workflows and Business
              Intelligence dashboards to derive actionable data insights.
            </span>
            <p className="mt-10 text-base md:text-xl">
              Visit my GitHub to see the code repositories and analysis
              notebooks{" "}
              <a
                href={`${siteMetadata.github}?tab=repositories`}
                target="_blank"
                className="font-semibold text-accent underline underline-offset-2 hover:text-accent/70"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
