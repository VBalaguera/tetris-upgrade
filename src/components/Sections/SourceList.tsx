import { sources } from "../../data/sources";

const SourceList = () => (
  <ul className="section-right__bottom__text section-right__bottom__sources">
    {sources.map(({ before, link, after }) => (
      <li key={link?.href ?? before}>
        {before}
        {link && (
          <a
            href={link.href}
            target={link.sameTab ? undefined : "_blank"}
            rel={link.sameTab ? undefined : "noopener noreferrer"}
          >
            {link.label}
          </a>
        )}
        {after}
      </li>
    ))}
  </ul>
);

export default SourceList;
