import EngagementList from "../../components/engagementList/EngagementList";
import engagements from "../../data/engagements.json";
import { socialMediaLinks } from "../../portfolio";
import "./community.css";

export default function Community() {
  return (
    <EngagementList
      {...engagements.community}
      contactLink={{ label: "Invite me to judge", url: socialMediaLinks.linkedin }}
    />
  );
}
