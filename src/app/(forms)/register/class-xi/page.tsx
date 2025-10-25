import { ClassXIForm } from "@/components/forms/ClassXIForm";
import { submitClassXIRegistration } from "@/lib/actions";
import { RegistrationPageLayout } from "@/components/shared/RegistrationPageLayout";

export default function ClassXIRegistrationPage() {
  return (
    <RegistrationPageLayout
      title="Class XI Registration"
      description="Please fill out the form below to register for Class XI annual examinations. You will need your Class X registration details."
    >
      <ClassXIForm onSubmit={submitClassXIRegistration} />
    </RegistrationPageLayout>
  );
}