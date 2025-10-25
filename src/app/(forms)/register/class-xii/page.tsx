import { ClassXIIForm } from "@/components/forms/ClassXIIForm";
import { submitClassXIIRegistration } from "@/lib/actions";
import { RegistrationPageLayout } from "@/components/shared/RegistrationPageLayout";

export default function ClassXIIRegistrationPage() {
  return (
    <RegistrationPageLayout
      title="Class XII Registration"
      description="Please fill out the form below to register for Class XII annual examinations. You will need your Class X and Class XI registration details."
    >
      <ClassXIIForm onSubmit={submitClassXIIRegistration} />
    </RegistrationPageLayout>
  );
}