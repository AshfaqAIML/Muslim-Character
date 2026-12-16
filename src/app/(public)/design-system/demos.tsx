"use client";

import * as React from "react";
import Link from "next/link";
import { BookmarkPlus, Folder, Star } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/** Button loading state — clicks set loading for two seconds. */
export function ButtonLoadingDemo() {
  const [loading, setLoading] = React.useState(false);
  return (
    <Button
      onClick={() => {
        setLoading(true);
        window.setTimeout(() => setLoading(false), 2000);
      }}
      loading={loading}
    >
      Save changes
    </Button>
  );
}

/** Complete form control set with labels and validation state. */
export function FormControlsDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-name">Full name</Label>
        <Input id="demo-name" placeholder="e.g. Ayesha Khan" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-email">Email address</Label>
        <Input id="demo-email" type="email" placeholder="you@example.com" aria-invalid />
        <p className="text-xs text-destructive">Please enter a valid email address.</p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-pathway">Learning pathway</Label>
        <Select id="demo-pathway" defaultValue="">
          <option value="" disabled>
            Choose a pathway…
          </option>
          <option value="young-explorers">Young Explorers (7–10)</option>
          <option value="growing-muslims">Growing Muslims (11–13)</option>
          <option value="muslim-teens">Muslim Teens (14–17)</option>
          <option value="young-adults">Young Adult Muslims (18–24)</option>
          <option value="adult-and-family">Adult and Family Education</option>
        </Select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-notes">Notes for the editor</Label>
        <Textarea id="demo-notes" placeholder="Optional feedback…" className="min-h-10" />
      </div>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="text-sm font-medium">Email notifications</legend>
        <label className="flex items-center gap-2.5 text-sm">
          <Checkbox defaultChecked />
          Lesson reminders
        </label>
        <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <Checkbox disabled />
          Weekly progress summary (coming soon)
        </label>
      </fieldset>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="text-sm font-medium">Reading direction preference</legend>
        <RadioGroup defaultValue="rtl" className="gap-2.5">
          <label className="flex items-center gap-2.5 text-sm">
            <RadioGroupItem value="rtl" />
            <span lang="ur" dir="rtl" className="font-urdu text-base leading-loose">
              دائیں سے بائیں
            </span>
          </label>
          <label className="flex items-center gap-2.5 text-sm">
            <RadioGroupItem value="ltr" />
            Left to right
          </label>
        </RadioGroup>
      </fieldset>
      <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4 sm:col-span-2">
        <div>
          <Label htmlFor="demo-switch" className="text-sm">
            Large text mode
          </Label>
          <p className="mt-1 text-xs text-muted-foreground">
            Increases reading text size across lessons and books.
          </p>
        </div>
        <Switch id="demo-switch" defaultChecked />
      </div>
    </div>
  );
}

/** Tabbed content. */
export function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-xl">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="contents">
          <span lang="ur" dir="rtl" className="font-urdu text-base leading-normal">
            فہرست
          </span>
        </TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm leading-relaxed text-muted-foreground">
        Tabs organise parallel content without extra navigation. Only one panel is
        in the accessibility tree at a time, and arrow keys move between tabs.
      </TabsContent>
      <TabsContent value="contents" className="text-sm leading-relaxed text-muted-foreground">
        <p lang="ur" dir="rtl" className="font-urdu text-base leading-[2.1]">
          ٹیبز متوازی مواد کو منظم رکھتے ہیں۔
        </p>
      </TabsContent>
      <TabsContent value="reviews" className="text-sm leading-relaxed text-muted-foreground">
        Review panels appear once the scholarly review workflow (Phase 9) is live.
      </TabsContent>
    </Tabs>
  );
}

/** Modal dialog. */
export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Bookmark this chapter</DialogTitle>
          <DialogDescription>
            Bookmarks are private to your account and sync across devices.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Label htmlFor="demo-bookmark-label">Label</Label>
          <Input id="demo-bookmark-label" placeholder="e.g. Revise before activity" />
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Save bookmark</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Dropdown menu with item kinds and keyboard shortcuts. */
export function DropdownDemo() {
  const [position, setPosition] = React.useState("editor");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuItem>
          <BookmarkPlus aria-hidden="true" />
          Bookmarks
          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Star aria-hidden="true" />
          Favourites
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>
          Show Urdu titles first
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Show Latin transliteration</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Content editor role</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="viewer">Viewer</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="editor">Editor</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="scholar">Scholar</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Tooltip on an icon action. */
export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Add to favourites">
          <Star aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Add to favourites</TooltipContent>
    </Tooltip>
  );
}

/** Alert feedback variants. */
export function AlertsDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Alert variant="info">
        <Folder aria-hidden="true" />
        <AlertTitle>Planned course</AlertTitle>
        <AlertDescription>
          This course is a planned entry. Lessons appear here as scholars prepare them.
        </AlertDescription>
      </Alert>
      <Alert variant="success">
        <Star aria-hidden="true" />
        <AlertTitle>Review approved</AlertTitle>
        <AlertDescription>
          The chapter was approved for publication by the review board.
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <BookmarkPlus aria-hidden="true" />
        <AlertTitle>Unfinished section</AlertTitle>
        <AlertDescription>
          Some lessons in this unit are still in preparation and not yet available.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <Folder aria-hidden="true" />
        <AlertTitle>Could not save</AlertTitle>
        <AlertDescription>
          Your bookmark could not be saved. Please check your connection and try again.
        </AlertDescription>
      </Alert>
    </div>
  );
}

/** Progress + skeleton loading states. */
export function ProgressDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span>Unit progress</span>
          <span className="tabular-nums text-muted-foreground">35%</span>
        </div>
        <Progress value={35} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span>Reading progress</span>
          <span className="tabular-nums text-muted-foreground">72%</span>
        </div>
        <Progress value={72} variant="gold" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span>Completed unit</span>
          <span className="tabular-nums text-muted-foreground">100%</span>
        </div>
        <Progress value={100} variant="gold" />
      </div>
    </div>
  );
}

/** Skeleton loading placeholder for a course card. */
export function SkeletonDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardContent className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-9 w-full" />
      </CardContent>
    </Card>
  );
}

/** Badge variants. */
export function BadgesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Published</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">PLANNED</Badge>
      <Badge variant="gold">Scholar approved</Badge>
      <Badge variant="success">Completed</Badge>
      <Badge variant="warning">In review</Badge>
      <Badge variant="destructive">Needs changes</Badge>
    </div>
  );
}

/** Button matrix. */
export function ButtonsDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="gold">Gold</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
        <Button asChild variant="outline">
          <Link href="/">As a link</Link>
        </Button>
      </div>
    </div>
  );
}
