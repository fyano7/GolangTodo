import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { Task } from "@/types/task";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Dashboard() {
  const [isDialogForOpen, setIsDialogForOpen] = useState<boolean>(false);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      userId: "1",
      title: "Design onboarding",
      description: "Description 1",
      label: "task 1",
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      userId: "1",
      title: "Fix dashboard bug",
      description: "Description 2",
      label: "task 2",
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "3",
      userId: "1",
      title: "Task 3",
        description: "Description 3",
      label: "task 3",
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  return (
    <SidebarProvider
      style={
        {
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <Card className="@container/card m-16">
                  <CardHeader className="border-b flex flex-row">
                    <div>
                      <CardTitle>Task list</CardTitle>
                      <CardDescription>Your current tasks list</CardDescription>
                    </div>
                    <Button className="ml-auto my-auto " onClick={() => setIsDialogForOpen(true)}>
                      Add Task
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-3">
                      {tasks.map((task) => (
                        <li key={task.id} className="flex items-start gap-3">
                          <Checkbox className="my-auto" />
                          <button
                            className={cn("text-left flex-1 space-y-0.5")}
                          >
                            <h1 className={cn("font-medium ")}>{task.title}</h1>
                            <p className={cn("text-muted-foreground text-sm")}>
                              {task.description}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <Dialog open={isDialogForOpen} onOpenChange={setIsDialogForOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle> New Task </DialogTitle>
              <DialogDescription>
              fill in the details for the new task.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field> 
                <Label> Title </Label>
                <Input />
              </Field>
              <Field>
                <Label> Description </Label>
                <Textarea />

              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline"> Close </Button>
              </DialogClose>
              <Button> Save Changes </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SidebarInset>
    </SidebarProvider>
  );
}
