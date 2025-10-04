import React from "react";

import InvitationForm from "./components/InvitationForm";
import LoadingState from "./components/LoadingState";
import SuccessState from "./components/SuccessState";
import { useAcceptInvitationPage } from "./hooks/useAcceptInvitationPage";

// Components

const AcceptInvitationPage: React.FC = () => {
  const {
    token: _token,
    email,
    manualToken,
    setManualToken,
    isAccepted,
    acceptInvitationMutation,
    handleManualAccept,
  } = useAcceptInvitationPage();

  if (acceptInvitationMutation.isPending) {
    return <LoadingState />;
  }

  if (isAccepted) {
    return <SuccessState />;
  }

  return (
    <InvitationForm
      email={email}
      error={acceptInvitationMutation.error}
      manualToken={manualToken}
      setManualToken={setManualToken}
      onManualAccept={handleManualAccept}
      isLoading={acceptInvitationMutation.isPending}
    />
  );
};

export default AcceptInvitationPage;
