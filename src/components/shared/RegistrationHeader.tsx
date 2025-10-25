interface RegistrationHeaderProps {
  title: string;
  description: string;
}

export function RegistrationHeader({ title, description }: RegistrationHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-xl md:text-3xl font-bold text-gray-900 mb-2">
        {title}
      </h1>
      <p className="text-base md:text-lg text-gray-600">
        {description}
      </p>
    </div>
  );
}