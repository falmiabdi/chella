import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { getAllUsers } from "../users/slice/userSlice";

const Profiles = () => {
  const dispatch = useAppDispatch();

  // Grab state from Redux
  const { Users, loading, error } = useAppSelector((state) => state.users);

  // Fetch all users on component mount
  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  return (
    <div>
      <h1>All User Profiles</h1>

      {/* Loading state */}
      {loading && <p>Loading users...</p>}

      {/* Error state */}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* User list */}
      <ul>
        {allUsers.map((user) => (
          <li key={user.id}>
            <strong>{user.fullName}</strong> ({user.username})
            <br />
            Referral Code: {user.referralCode || "N/A"}
            <br />
            Balance: {user.amount ?? 0} ETB
            <br />
            Total Earned: {user.totalEarned ?? 0} ETB
            <br />
            Total Referred: {user.totalReferred ?? 0}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Profiles;
