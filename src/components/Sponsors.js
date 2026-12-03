"use client";
import { isFilled } from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import SectionWrapper from "./layout/SectionWrapper";

const Sponsors = ({ slice }) => {
  const { heading, subheading } = slice.primary;
  const sponsors = slice.items || [];

  return (
    <SectionWrapper>
      <div className="text-center">
        {heading && (
          <h2 className="text-heading-1 color-green-900 mb-20">{heading}</h2>
        )}
        {subheading && (
          <p className="text-body-lead color-gray-600 mb-60">{subheading}</p>
        )}
      </div>
      <ul className="list-partners sponsors-list">
        {sponsors.map((sponsor, index) => {
          const hasLink = isFilled.link(sponsor.link);
          const logo = sponsor.logo && (
            <PrismicNextImage
              field={sponsor.logo}
              alt={sponsor.company_name || "Company logo"}
              className="sponsors-list__logo"
            />
          );

          return (
            <li key={index} className="sponsors-list__item">
              {hasLink ? (
                <PrismicNextLink
                  field={sponsor.link}
                  className="sponsors-list__link"
                >
                  {logo}
                </PrismicNextLink>
              ) : (
                <span className="sponsors-list__link sponsors-list__link--static">
                  {logo}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <style jsx global>{`
        .list-partners.sponsors-list {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px 16px;
          border-bottom: 1px solid #d0d5dd;
          padding-bottom: 50px;
          text-align: center;
          width: 100%;
        }

        .list-partners.sponsors-list .sponsors-list__item {
          display: flex;
          width: calc(20% - 13px);
          margin-bottom: 0 !important;
          padding: 0 !important;
          text-align: center;
        }

        .list-partners.sponsors-list .sponsors-list__link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 80px;
          padding: 10px;
          cursor: pointer;
        }

        .list-partners.sponsors-list .sponsors-list__link--static {
          cursor: default;
        }

        .list-partners.sponsors-list .sponsors-list__logo {
          filter: grayscale(100%);
          opacity: 0.7;
          transition: all 0.3s ease;
          max-width: 100%;
          max-height: 60px;
          width: auto;
          height: auto;
          object-fit: contain;
        }

        .list-partners.sponsors-list .sponsors-list__link:hover .sponsors-list__logo {
          filter: grayscale(0%);
          opacity: 1;
        }

        @media (max-width: 991.98px) {
          .list-partners.sponsors-list .sponsors-list__item {
            width: calc(33.333% - 11px);
          }
        }

        @media (max-width: 767.98px) {
          .list-partners.sponsors-list {
            gap: 24px 16px;
          }

          .list-partners.sponsors-list .sponsors-list__item {
            width: calc(50% - 8px);
          }

          .list-partners.sponsors-list .sponsors-list__link {
            height: 96px;
            padding: 8px;
          }

          .list-partners.sponsors-list .sponsors-list__logo {
            max-height: 72px;
          }
        }
      `}</style>
    </SectionWrapper>
  );
};

export default Sponsors;
