import Head from "next/head";

import { NextSeo } from "next-seo";

import LandingHero from "@/components/landing-hero";
import SkillsShowcase from "@/components/skills/skills-showcase";
import ProjectShowcase from "@/components/projects/project-showcase";
import { PROJECT_SHOWCASE } from "@/data/projects";
import { SKILLS_DATA } from "@/data/skills";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Home() {
  return (
    <>
      <NextSeo
        title="Ansh Tyagi | Data Analyst Portfolio"
        description="Explore the professional portfolio of Ansh Tyagi, a Computer Science undergraduate specializing in Data Analytics and Business Intelligence. Discover projects in SQL, Python, Power BI, and Advanced Excel."
        canonical={siteMetadata.siteUrl}
        openGraph={{
          url: siteMetadata.siteUrl,
          title: "Ansh Tyagi - Data Analyst Portfolio",
          description:
            "Explore the professional portfolio of Ansh Tyagi, specializing in Data Analytics, Business Intelligence, Python, SQL, Power BI, and Advanced Excel.",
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
              "Ansh Tyagi, Data Analyst, Business Intelligence, Python, SQL, Power BI, Advanced Excel, Data Visualization, EDA, Portfolio",
          },
        ]}
      />
      <Head>
        {siteMetadata.googleSiteVerification && (
          <meta
            name="google-site-verification"
            content={siteMetadata.googleSiteVerification}
          />
        )}
      </Head>
      <LandingHero />
      <SkillsShowcase skills={SKILLS_DATA} />
      <ProjectShowcase projects={PROJECT_SHOWCASE} />
    </>
  );
}
