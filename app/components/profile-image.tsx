import { publicProfile } from "~/content/profile";

export default function ProfileImage() {
  return (
    <img
      src={publicProfile.displayImagePath}
      width={224}
      height={224}
      alt={`Portrait of ${publicProfile.name}`}
      decoding="async"
      loading="lazy"
    />
  );
}
