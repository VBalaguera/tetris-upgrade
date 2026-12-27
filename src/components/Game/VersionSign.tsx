import { SKIN_DETAILS, type Skin } from "../../game/skins";

type VersionSignProps = {
  skin: Skin;
};

const VersionSign = ({ skin }: VersionSignProps) => {
  const { label, year } = SKIN_DETAILS[skin];
  return (
    <p className="version">
      {label} ({year})
    </p>
  );
};

export default VersionSign;
