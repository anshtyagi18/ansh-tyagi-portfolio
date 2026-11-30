import { NextSeo } from "next-seo";

import AboutHero from "@/components/about-hero";
import ExperienceShowcaseList from "@/components/experience/experience-showcase-list";
import { EXPERIENCE } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { CERTIFICATIONS } from "@/data/certifications";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function About() {
  return (
    <>
      <NextSeo
        title="About Ansh Tyagi | Data Analyst"
        description="Learn more about Ansh Tyagi, a Computer Science undergraduate specializing in Data Analytics and Business Intelligence. Proficient in Python, SQL, Power BI, and Advanced Excel."
        canonical={`${siteMetadata.siteUrl}/about`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/about`,
          title: "Learn About Ansh Tyagi - Data Analyst",
          description:
            "Dive into the journey of Ansh Tyagi, specializing in Data Analytics and Business Intelligence with hands-on experience in EDA, SQL, Power BI, and dashboard development.",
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
              "Ansh Tyagi, Data Analyst, Business Intelligence, Python, SQL, Power BI, Advanced Excel, EDA, Tableau, AICTE EduSkills, Deloitte, RKGITM, Ghaziabad",
          },
        ]}
      />
      <AboutHero />
      <ExperienceShowcaseList title="Experience" details={EXPERIENCE} />
      <ExperienceShowcaseList title="Education" details={EDUCATION} />
      <ExperienceShowcaseList title="Certifications" details={CERTIFICATIONS} />
    </>
  );
}
