"use client";

import MorphicNavbar from "@/components/kokonutui/morphic-navbar";
import GradientButton from "@/components/kokonutui/gradient-button";
import { primaryNav } from "@/content/nav";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export function StyleguideInteractive() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-lg text-ink">Morphic navbar</h2>
        <p className="mt-2 text-xs text-grey-600">
          Kokonut morphic pill. Active tab follows the route.
        </p>
        <div className="mt-4">
          <MorphicNavbar items={primaryNav} />
        </div>
      </section>

      <section>
        <h2 className="text-lg text-ink">Buttons</h2>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <GradientButton label="Start a conversation" />
        </div>
        <p className="mt-3 text-xs text-grey-600">
          Kokonut gradient button: primary CTAs only, maximum two per page. One
          specimen here.
        </p>
      </section>

      <section>
        <h2 className="text-lg text-ink">Form controls</h2>
        <form className="mt-4 grid max-w-md gap-4">
          <div className="grid gap-2">
            <Label htmlFor="org">Organisation</Label>
            <Input id="org" name="org" placeholder="Fund or company name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="note">Note</Label>
            <Textarea id="note" name="note" placeholder="What you need help with" />
          </div>
          <Button type="button">Send enquiry</Button>
        </form>
      </section>

      <section className="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog</DialogTitle>
              <DialogDescription>
                Structural overlay. Keyboard focus should stay inside.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet</SheetTitle>
              <SheetDescription>
                Side panel for navigation and short forms.
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </section>

      <section>
        <h2 className="text-lg text-ink">Tabs</h2>
        <Tabs defaultValue="scaling" className="mt-4 max-w-lg">
          <TabsList>
            <TabsTrigger value="scaling">Scaling</TabsTrigger>
            <TabsTrigger value="expansion">Expansion</TabsTrigger>
            <TabsTrigger value="capital">Capital</TabsTrigger>
          </TabsList>
          <TabsContent value="scaling" className="pt-3 text-sm text-grey-600">
            Scaling
          </TabsContent>
          <TabsContent value="expansion" className="pt-3 text-sm text-grey-600">
            International expansion
          </TabsContent>
          <TabsContent value="capital" className="pt-3 text-sm text-grey-600">
            Capital acquisition
          </TabsContent>
        </Tabs>
      </section>

      <section>
        <h2 className="text-lg text-ink">Accordion</h2>
        <Accordion type="single" collapsible className="mt-4 max-w-lg">
          <AccordionItem value="fee">
            <AccordionTrigger>What does the commitment fee do?</AccordionTrigger>
            <AccordionContent>
              It holds the engagement. The work itself is pro bono.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="cycle">
            <AccordionTrigger>When do applications open?</AccordionTrigger>
            <AccordionContent>
              Cycle dates live in content/cycles.ts and drive every open/closed
              label on the site.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section>
        <h2 className="text-lg text-ink">Navigation menu</h2>
        <NavigationMenu className="mt-4">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Live routes</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-48 gap-1 p-2">
                  <li>
                    <NavigationMenuLink href="/">Home</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="/impact">Impact</NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </section>
    </div>
  );
}
