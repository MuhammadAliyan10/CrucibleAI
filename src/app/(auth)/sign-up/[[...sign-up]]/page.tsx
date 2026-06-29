import { Card } from "@/components/ui/card";
import { SignUpForm } from "@/features/auth/components/sign-up-form";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md shadow-lg border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden p-6 sm:p-8">
        <SignUpForm />
      </Card>
    </div>
  );
}
