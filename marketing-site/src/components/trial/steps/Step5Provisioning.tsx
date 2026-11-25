import React from "react";

interface Step5ProvisioningProps {
  provisioningStatus: string;
}

export function Step5Provisioning({ provisioningStatus }: Step5ProvisioningProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="animate-in zoom-in-95 duration-200 w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl border border-[#ECE5F6]">
        {/* Spinner Ring */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#ECE5F6] border-t-[#5D3FC2]" />
        </div>

        <h3 className="text-2xl font-bold tracking-tight text-[#1E1535]">
          We are setting up your account!
        </h3>
        <p className="mt-2 text-sm text-[#7B7291]">
          {provisioningStatus}
        </p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#5D3FC2]">
          Please wait...
        </p>
      </div>
    </div>
  );
}
