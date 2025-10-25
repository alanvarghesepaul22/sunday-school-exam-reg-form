import { ClassXForm } from "@/components/forms/ClassXForm";
import { submitClassXRegistration } from "@/lib/actions";
import { RegistrationPageLayout } from "@/components/shared/RegistrationPageLayout";

export default function ClassXRegistrationPage() {
  return (
    <RegistrationPageLayout
      title="Class X Registration"
      description="Please fill out the form below to register for Class X annual examinations."
    >
      <ClassXForm onSubmit={submitClassXRegistration} />
    </RegistrationPageLayout>
  );
}
