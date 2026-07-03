interface ProfilePageShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function ProfilePageShell({
  title,
  description,
  children,
}: ProfilePageShellProps) {
  return (
    <div className="min-w-0">
      <h1 className="text-2xl font-bold text-[#2b2b2b] sm:text-[2rem] sm:leading-tight">
        {title}
      </h1>

      <p className="mt-2 text-sm text-[#8a8a8a] sm:text-base">{description}</p>

      <hr className="my-5 border-0 border-t border-dashed border-[#d8d8d8] sm:my-6" />

      {children}
    </div>
  );
}
