// 'use client';

import type { Metadata } from 'next';
import { ClerkProvider, UserButton } from '@clerk/nextjs';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

export const metadata: Metadata = {
  title: 'OrthoChat',
  description: 'UWA Orthodontics Chat App',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      afterSignOutUrl="/sign-in"   
      appearance={{
        layout: { unsafe_disableDevelopmentModeWarnings: true },
        variables: { colorPrimary: '#2A8BF2' },
      }}
    >
      <html lang="en">
        <body>
          <header style={{ display: 'flex', justifyContent: 'flex-end', padding: 12 }}>
            <UserButton /> 
          </header>
          <main>{children}</main>
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
