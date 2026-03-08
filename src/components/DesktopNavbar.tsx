import { currentUser } from "@clerk/nextjs/server";
import { Button } from "./ui/button";
import Link from "next/link";
import { HomeIcon, BellIcon, UserIcon } from "lucide-react";
import { SignInButton, UserButton } from "@clerk/nextjs";

async function DesktopNavbar() {
  const user = await currentUser();

  return (
    <div className="hidden md:flex items-center space-x-2">
      <Button
        variant="ghost"
        className="flex items-center gap-2 rounded-full px-4 text-sm hover:bg-sky-100/80"
        asChild
      >
        <Link href="/">
          <HomeIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Home</span>
        </Link>
      </Button>

      {user ? (
        <>
          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-full px-4 text-sm hover:bg-sky-100/80"
            asChild
          >
            <Link href="/notifications">
              <BellIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Notifications</span>
            </Link>
          </Button>

          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-full px-4 text-sm hover:bg-sky-100/80"
            asChild
          >
            <Link href={`/profile/${user.username ?? user.emailAddresses[0].emailAddress.split("@")[0]}`}>
              <UserIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Profile</span>
            </Link>
          </Button>

          <div className="ml-2 rounded-full border border-white/60 bg-white/80 p-1 shadow-sm flex justify-center items-center">
            <UserButton />
          </div>
        </>
      ) : (
        <SignInButton mode="modal">
          <Button className="rounded-full bg-sky-600 text-white hover:bg-sky-700">Sign In</Button>
        </SignInButton>
      )}
    </div>
  );
}

export default DesktopNavbar;
