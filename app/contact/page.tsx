import { RiMailLine } from "@remixicon/react"

import SimpleForm from "@/components/client/form/SimpleForm"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-8 max-w-xl space-y-2">
        <p className="text-xs font-medium text-muted-foreground">Contact</p>
        <h1 className="text-2xl font-semibold tracking-tight">
          Let&apos;s talk about what you&apos;re building.
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          This form is wired to a local route handler so you can swap in your
          email provider when you&apos;re ready.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex size-8 items-center justify-center rounded-md border bg-muted/50">
            <RiMailLine className="size-4 text-muted-foreground" />
          </div>
          <CardTitle>Send a message</CardTitle>
          <CardDescription>
            We&apos;ll use this as the starting point for your contact flow.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SimpleForm />
        </CardContent>
      </Card>
    </main>
  )
}
