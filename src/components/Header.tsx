import { Bell, DatabaseZap, Mail, Plus, Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "./ui/label";

type DashboardHeaderProps = {
  heading?: string;
  text?: string;
  children?: React.ReactNode;
};

export default function Header({
  heading = "InventoryDash",
  text,
  children,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col border-b bg-white">
      <div className="flex items-center justify-between px-4 py-3 gap-4">
        <div className="flex items-center gap-2">
          <DatabaseZap className="text-slate-900" />
          <div className="flex flex-col">
            <span className="text-lg font-semibold leading-tight">
              {heading}
            </span>
            {text && <span className="text-xs text-slate-500">{text}</span>}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 flex-1 max-w-4xl">
          <div className="flex items-center relative w-full max-w-md">
            <span className="absolute left-3">
              <Search className="text-gray-400" size={15} />
            </span>
            <Input
              type="search"
              placeholder="Search here..."
              className="pl-9 text-xs"
            />
          </div>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs">
                  Language
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>German</DropdownMenuItem>
                <DropdownMenuItem>Japanese</DropdownMenuItem>
                <DropdownMenuItem>Spanish</DropdownMenuItem>
                <DropdownMenuItem>French</DropdownMenuItem>
                <DropdownMenuItem>Italian</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Mail className="text-gray-600" size={20} />
            <Bell className="text-gray-600" size={20} />
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>LV</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      {children && <div className="px-4 pb-2">{children}</div>}
    </header>
  );
}
