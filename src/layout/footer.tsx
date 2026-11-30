import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Award } from "lucide-react";
import { SiGooglecloud } from "react-icons/si";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center gap-20 bg-transparent px-6 py-8 sm:px-14 md:px-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 rounded-2xl bg-accent p-8 text-background sm:p-12 md:gap-10 lg:p-16">
        <div className="text-center">
          <span className="inline-block rounded-full bg-background px-4 py-1.5 text-xs font-semibold uppercase text-accent md:text-sm lg:text-base">
            Get in touch
          </span>
        </div>
        <a
          href={`mailto:${siteMetadata.email}`}
          target="_blank"
          className="cursor-pointer text-center text-2xl font-bold underline transition-opacity hover:opacity-90 sm:text-4xl lg:text-5xl"
        >
          {siteMetadata.email}
        </a>
      </div>
      <div className="flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:justify-between lg:mx-auto lg:max-w-7xl">
        <span className="text-foreground">
          ©{new Date().getFullYear()} Ansh Tyagi
        </span>
        <div className="flex items-center gap-6">
          {siteMetadata.linkedin && (
            <a
              href={siteMetadata.linkedin}
              target="_blank"
              className="h-6 w-6"
              aria-label="link to LinkedIn"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="text-accent transition-colors duration-150 hover:text-accent-foreground" />
            </a>
          )}
          {siteMetadata.github && (
            <a
              href={siteMetadata.github}
              target="_blank"
              className="h-6 w-6"
              aria-label="link to Github"
              title="GitHub Profile"
            >
              <GithubIcon className="text-accent transition-colors duration-150 hover:text-accent-foreground" />
            </a>
          )}
          {siteMetadata.googleSkill && (
            <a
              href={siteMetadata.googleSkill}
              target="_blank"
              className="h-6 w-6"
              aria-label="link to Google Cloud Skill Profile"
              title="Google Cloud Skill Profile"
            >
              <SiGooglecloud className="h-6 w-6 text-accent transition-colors duration-150 hover:text-accent-foreground" />
            </a>
          )}
          {siteMetadata.credly && (
            <a
              href={siteMetadata.credly}
              target="_blank"
              className="h-6 w-6"
              aria-label="link to Credly Badge"
              title="Credly Verified Certification"
            >
              <Award className="h-6 w-6 text-accent transition-colors duration-150 hover:text-accent-foreground" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
