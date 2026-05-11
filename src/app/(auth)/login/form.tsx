"use client";

import { useState } from "react";
import { useActionState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signIn, signUp } from "@/app/auth-actions";
import { toast } from "sonner";

export function LoginForm() {
  const [signInState, signInAction, signInPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const email = formData.get("email-signin");
      const password = formData.get("password-signin");
      const result = await signIn({ email: email as string, password: password as string });

      if (!result.success) {
        toast.error(result.error);
        return result;
      }

      return result;
    },
    null
  );

  const [signUpState, signUpAction, signUpPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const email = formData.get("email-signup");
      const password = formData.get("password-signup");
      const result = await signUp({ email: email as string, password: password as string });

      if (!result.success) {
        toast.error(result.error);
        return result;
      }

      toast.success("Account created! Redirecting...");
      return result;
    },
    null
  );

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader>
        <CardTitle>Authentication</CardTitle>
        <CardDescription>
          Sign in to your account or create a new one
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          {/* Sign In Tab */}
          <TabsContent value="signin">
            <form action={signInAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-signin">Email</Label>
                <Input
                  id="email-signin"
                  name="email-signin"
                  type="email"
                  placeholder="you@example.com"
                  required
                  disabled={signInPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password-signin">Password</Label>
                <Input
                  id="password-signin"
                  name="password-signin"
                  type="password"
                  placeholder="••••••••"
                  required
                  disabled={signInPending}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={signInPending}
              >
                {signInPending ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </TabsContent>

          {/* Sign Up Tab */}
          <TabsContent value="signup">
            <form action={signUpAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-signup">Email</Label>
                <Input
                  id="email-signup"
                  name="email-signup"
                  type="email"
                  placeholder="you@example.com"
                  required
                  disabled={signUpPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password-signup">Password</Label>
                <Input
                  id="password-signup"
                  name="password-signup"
                  type="password"
                  placeholder="••••••••"
                  required
                  disabled={signUpPending}
                  minLength={6}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={signUpPending}
              >
                {signUpPending ? "Creating Account..." : "Sign Up"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
