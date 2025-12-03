import { SpinnerCircularFixed } from "spinners-react";

export default function LoadingSpinner({ isLoading }: { isLoading: boolean }) {
  if (isLoading)
    return (
      <div className="flex justify-center items-center py-32">
        <SpinnerCircularFixed size={25} color="#1DA1F2" />
      </div>
    );

  return null;
}
