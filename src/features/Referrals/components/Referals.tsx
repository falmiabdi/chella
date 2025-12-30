import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/hooks";
import {
  getMyReferredUsers,
  selectMyReferredUsers,
  selectReferralLoading,
  selectReferralError,
} from "../slice/referralSlice";

export default function Referrals() {
  const dispatch = useAppDispatch();

  // Redux selectors
  const referredUsers = useAppSelector(selectMyReferredUsers);
  const loading = useAppSelector(selectReferralLoading);
  const error = useAppSelector(selectReferralError);

  useEffect(() => {
    dispatch(getMyReferredUsers());
  }, [dispatch]);

  return (
    <div className="p-6 bg-gray-800 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6 text-white">
        My Referred Users
      </h2>

      {loading && (
        <p className="text-gray-500 animate-pulse">Loading referred users...</p>
      )}

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {referredUsers && referredUsers.length > 0
          ? referredUsers.map((user) => (
              <div
                key={user.id}
                className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition duration-200"
              >
                <p className="font-medium text-gray-700">
                  Username: {user.referredUserUsername}
                </p>
                <p className="text-gray-500 text-sm">
                  user Id: {user.referredUserId}
                </p>
                <p className="text-gray-500 text-sm">
                  Referd FullName: {user.referredUserFullName}
                </p>
              </div>
            ))
          : !loading && (
              <p className="text-gray-400 col-span-full">
                No referred users found.
              </p>
            )}
      </div>
    </div>
  );
}
