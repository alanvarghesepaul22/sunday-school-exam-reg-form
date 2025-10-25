import { ReactNode } from "react";
import { BackToHomeButton } from "./BackToHomeButton";
import { RegistrationHeader } from "./RegistrationHeader";

interface RegistrationPageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function RegistrationPageLayout({
  title,
  description,
  children,
}: RegistrationPageLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <BackToHomeButton />
        </div>

        <RegistrationHeader title={title} description={description} />

        <div className="bg-white rounded-lg shadow-sm p-2 md:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}