'use client';

import {
  ClerkLoaded,
  ClerkLoading,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
} from '@clerk/nextjs';
import NavBar from '@/components/main/NavBar';

export default function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen bg-base-100">
      {/* 1) 加载状态（刚初始化 Clerk 时） */}
      <ClerkLoading>
        <div className="flex h-full w-full items-center justify-center">
          <p className="text-xl">Loading...</p>
        </div>
      </ClerkLoading>

      {/* 2) Clerk 加载完成后再根据登录态分支 */}
      <ClerkLoaded>
        {/* 已登录：渲染导航和页面内容 */}
        <SignedIn>
          {/* Change to flex-row layout with navbar on left and content on right */}
          <div className="flex flex-row w-full min-h-screen">
            {/* Navbar - fixed width on the left */}
              <NavBar />
            
            {/* Main content area - takes remaining width on the right */}
            <div className="flex-1 m-4 md:m-8 md:ml-4 rounded-xl shadow-standard bg-base-100 min-h-0 overflow-auto">
              {children}
            </div>
          </div>
        </SignedIn>

        {/* 未登录：立即跳到 /sign-in，避免不停请求 */}
        <SignedOut>
          <RedirectToSignIn />
        </SignedOut>
      </ClerkLoaded>
    </div>
  );
}