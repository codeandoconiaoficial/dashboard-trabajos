import { useState, useEffect, useCallback } from "react";

import { useSearchParams } from "react-router-dom";

import { useAcceptInvitation } from "@/hooks/useAuth";

export const useAcceptInvitationPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");
  const [manualToken, setManualToken] = useState("");
  const [isAccepted, setIsAccepted] = useState(false);

  const acceptInvitationMutation = useAcceptInvitation();

  const handleAcceptInvitation = useCallback(
    async (invitationToken: string) => {
      try {
        await acceptInvitationMutation.mutateAsync(invitationToken);
        setIsAccepted(true);
      } catch (error) {
        // Error manejado por el hook
      }
    },
    [acceptInvitationMutation],
  );

  useEffect(() => {
    if (token) {
      handleAcceptInvitation(token);
    }
  }, [token, handleAcceptInvitation]);

  const handleManualAccept = () => {
    if (manualToken.trim()) {
      handleAcceptInvitation(manualToken.trim());
    }
  };

  return {
    token,
    email,
    manualToken,
    setManualToken,
    isAccepted,
    acceptInvitationMutation,
    handleManualAccept,
  };
};
