import { UserProfile } from "@clerk/clerk-react";

const Profile = () => {
  return (
    <div className="w-full h-full rounded-lg">
      <style>
        {`
          .cl-userProfile-root {
            width: 100%;
            height: 100%;
          }

          .cl-userProfile-root .cl-cardBox {
            width: 100%;
            height: 100%;
            max-height: 100%;
            max-width: 100%;
            border-radius: var(--radius);
          }
        `}
      </style>
      <UserProfile />
    </div>
  );
};

export default Profile;
