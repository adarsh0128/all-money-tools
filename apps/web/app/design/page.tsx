'use client';

import { useState } from 'react';
import { AmountInWords } from '@/components/amount-in-words';
import { NumberField } from '@/components/number-field';
import { SliderField } from '@/components/slider-field';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toggle } from '@/components/ui/toggle';
import { Tooltip, TooltipTrigger } from '@/components/ui/tooltip';

// Metadata cannot be exported from a client component; the route title is set by the root template for now.
export default function DesignPage() {
  const [amount, setAmount] = useState(1250000);
  const [rate, setRate] = useState(12);
  const [sliderValue, setSliderValue] = useState(42);
  const [inputValue, setInputValue] = useState('Monthly investment');
  const [plan, setPlan] = useState('balanced');
  const [notifications, setNotifications] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [buttonClicks, setButtonClicks] = useState(0);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand">AllMoneyTools · Stage 2</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Design system</h1>
          <p className="mt-2 text-text-secondary">
            Interactive reference for the reusable building blocks used across every calculator.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-[10px] border border-border bg-surface p-2">
          <span className="text-sm text-text-secondary">Theme</span>
          <ThemeToggle />
        </div>
      </header>

      <section aria-labelledby="foundations-heading" className="mt-9">
        <SectionHeading
          id="foundations-heading"
          eyebrow="01 · Foundations"
          title="Tokens & content"
          description="Color roles and financial typography adapt to the active theme."
        />
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Colour tokens</CardTitle>
              <CardDescription>
                Semantic CSS variables used throughout the interface.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Background', 'var(--background)'],
                  ['Surface', 'var(--surface)'],
                  ['Border', 'var(--border)'],
                  ['Brand', 'var(--brand)'],
                  ['Positive', 'var(--positive)'],
                  ['Negative', 'var(--negative)'],
                  ['Warning', 'var(--warning)'],
                ].map(([name, color]) => (
                  <div key={name} className="rounded-[10px] border border-border p-2">
                    <div
                      className="h-12 rounded-md border border-border"
                      style={{ background: color }}
                    />
                    <p className="mt-2 text-xs font-medium">{name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Financial amount</CardTitle>
              <CardDescription>
                Live Indian-number formatting and amount-in-words component.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NumberField
                label="Investment amount"
                value={amount}
                onChange={setAmount}
                unit="₹"
                min={0}
              />
              <div className="mt-4 rounded-[10px] bg-background p-4">
                <p className="text-sm text-text-secondary">Formatted value</p>
                <p className="tnum mt-1 break-words text-3xl font-semibold text-brand">
                  ₹{amount.toLocaleString('en-IN')}
                </p>
                <AmountInWords value={amount} />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="actions-heading" className="mt-9">
        <SectionHeading
          id="actions-heading"
          eyebrow="02 · Actions"
          title="Buttons & status"
          description="Hover and keyboard focus states are visible; click the primary action to update its count."
        />
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Button</CardTitle>
            <CardDescription>
              Primary, secondary, ghost and destructive variants, with disabled and size examples.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setButtonClicks((count) => count + 1)}>
              Primary action <span aria-hidden="true">→</span>
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button disabled>Disabled</Button>
            <span className="text-sm text-text-secondary" aria-live="polite">
              Clicked {buttonClicks} {buttonClicks === 1 ? 'time' : 'times'}
            </span>
            <div className="flex w-full flex-wrap items-center gap-2 border-t border-border pt-4">
              <span className="mr-2 text-sm text-text-secondary">Sizes</span>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="inputs-heading" className="mt-9">
        <SectionHeading
          id="inputs-heading"
          eyebrow="03 · Form controls"
          title="Inputs & selection"
          description="Edit the field, choose a plan, and drag the range control to see synchronized state."
        />
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Input & slider</CardTitle>
              <CardDescription>Default, focus, disabled and error presentations.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <div className="grid gap-2">
                <label htmlFor="demo-input" className="text-sm font-medium">
                  Editable input
                </label>
                <Input
                  id="demo-input"
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder="Enter a value"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="error-input" className="text-sm font-medium">
                  Error state
                </label>
                <Input id="error-input" defaultValue="-100" error="Amount must be zero or more." />
              </div>
              <div className="grid gap-2">
                <label htmlFor="disabled-input" className="text-sm font-medium">
                  Disabled state
                </label>
                <Input id="disabled-input" defaultValue="Read-only value" disabled />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="demo-slider" className="text-sm font-medium">
                    Standalone slider
                  </label>
                  <Badge variant="secondary">{sliderValue}%</Badge>
                </div>
                <Slider
                  id="demo-slider"
                  min={0}
                  max={100}
                  value={sliderValue}
                  onChange={(event) => setSliderValue(Number(event.target.value))}
                  aria-label="Standalone percentage slider"
                />
                <div className="flex justify-between text-xs text-text-secondary">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
              <div className="grid gap-2">
                <label htmlFor="disabled-slider" className="text-sm font-medium">
                  Disabled slider
                </label>
                <Slider
                  id="disabled-slider"
                  min={0}
                  max={100}
                  value={25}
                  disabled
                  aria-label="Disabled percentage slider"
                />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Select & composed slider field</CardTitle>
              <CardDescription>
                Native select options and a typed value synchronized with its range.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-2">
                <label htmlFor="plan-select" className="text-sm font-medium">
                  Portfolio style
                </label>
                <Select
                  id="plan-select"
                  value={plan}
                  onChange={(event) => setPlan(event.target.value)}
                >
                  <option value="conservative">Conservative</option>
                  <option value="balanced">Balanced</option>
                  <option value="growth">Growth</option>
                </Select>
                <p className="text-sm text-text-secondary">
                  Selected: <span className="font-medium capitalize text-text-primary">{plan}</span>
                </p>
              </div>
              <SliderField
                label="Expected return"
                value={rate}
                onChange={setRate}
                min={1}
                max={30}
                unit="%"
              />
              <SliderField
                label="Error example"
                value={18}
                onChange={() => undefined}
                min={0}
                max={100}
                unit="%"
                error="Value is outside the recommended range."
              />
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="navigation-heading" className="mt-9">
        <SectionHeading
          id="navigation-heading"
          eyebrow="04 · Navigation"
          title="Tabs, toggle & tooltip"
          description="Switch views, change the setting, and hover or focus the tooltip trigger."
        />
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Tabs</CardTitle>
              <CardDescription>
                Click or use arrow keys to change the selected panel.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" label="Example calculator views">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
                  <TabsTrigger value="disabled" disabled>
                    Disabled
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <div className="rounded-[10px] bg-background p-4 text-sm">
                    Overview panel · estimated value{' '}
                    <strong className="text-brand">₹15,40,000</strong>
                  </div>
                </TabsContent>
                <TabsContent value="breakdown">
                  <div className="rounded-[10px] bg-background p-4 text-sm">
                    Breakdown panel · invested amount{' '}
                    <strong className="text-text-primary">₹12,50,000</strong>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Toggle & tooltip</CardTitle>
              <CardDescription>
                Both controls work with pointer and keyboard interaction.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <Toggle
                checked={notifications}
                onChange={(event) => setNotifications(event.target.checked)}
                label="Price movement alerts"
              />
              <p className="text-sm text-text-secondary" aria-live="polite">
                Alerts are{' '}
                <strong className="text-text-primary">{notifications ? 'on' : 'off'}</strong>.
              </p>
              <Toggle checked label="Enabled selected" onChange={() => undefined} />
              <Toggle disabled label="Disabled toggle" />
              <div className="border-t border-border pt-4">
                <Tooltip content="The assumed annual rate of return for this estimate.">
                  <TooltipTrigger className="cursor-help rounded-sm border-b border-dotted border-text-secondary text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                    What is expected return?
                  </TooltipTrigger>
                </Tooltip>
                <p className="mt-3 text-xs text-text-secondary">
                  Hover over or focus the label to reveal its tooltip.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="feedback-heading" className="mt-9">
        <SectionHeading
          id="feedback-heading"
          eyebrow="05 · Feedback & data"
          title="Accordion, badges & table"
          description="Expandable details, semantic status chips, and responsive tabular data."
        />
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Accordion</CardTitle>
              <CardDescription>
                Expand and collapse each item to reveal its content.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="border-t border-border">
                <AccordionItem value="returns">
                  <AccordionTrigger>How are returns estimated?</AccordionTrigger>
                  <AccordionContent>
                    Estimates apply the selected annual rate to the investment horizon. Actual
                    returns vary and are not guaranteed.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="fees">
                  <AccordionTrigger>Are fees included?</AccordionTrigger>
                  <AccordionContent>
                    This component example is illustrative; calculator-specific assumptions should
                    be stated alongside results.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Badge</CardTitle>
              <CardDescription>Compact semantic states and selected emphasis.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge>Selected</Badge>
              <Badge variant="secondary">Default</Badge>
              <Badge variant="outline">Outlined</Badge>
              <Badge variant="positive">Positive</Badge>
              <Badge variant="negative">Negative</Badge>
              <Badge variant="warning">Warning</Badge>
            </CardContent>
          </Card>
        </div>
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Table</CardTitle>
            <CardDescription>
              Sample portfolio values; on narrow screens the table scrolls horizontally.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>Allocation</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Equity funds</TableCell>
                  <TableCell>60%</TableCell>
                  <TableCell className="tnum text-right">₹7,50,000</TableCell>
                  <TableCell>
                    <Badge variant="positive">On track</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Fixed income</TableCell>
                  <TableCell>30%</TableCell>
                  <TableCell className="tnum text-right">₹3,75,000</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Stable</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Cash</TableCell>
                  <TableCell>10%</TableCell>
                  <TableCell className="tnum text-right">₹1,25,000</TableCell>
                  <TableCell>
                    <Badge variant="warning">Review</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="dialog-heading" className="mt-9">
        <SectionHeading
          id="dialog-heading"
          eyebrow="06 · Overlay"
          title="Dialog"
          description="Open and close by button, backdrop, close action, or Escape key."
        />
        <Card className="mt-4">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-5">
            <div>
              <p className="font-medium">Investment details</p>
              <p className="mt-1 text-sm text-text-secondary">
                A modal example with accessible title and description.
              </p>
            </div>
            <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
          </CardContent>
        </Card>
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent descriptionId="demo-dialog-description">
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle>Investment details</DialogTitle>
              <DialogDescription id="demo-dialog-description">
                This dialog can be dismissed with Escape, a click outside, or the close button.
              </DialogDescription>
            </div>
            <DialogClose
              className="px-2 py-1 text-xl leading-none text-text-secondary"
              aria-label="Close dialog"
            >
              ×
            </DialogClose>
          </div>
          <div className="mt-5 rounded-[10px] bg-background p-4">
            <p className="text-sm text-text-secondary">Current example amount</p>
            <p className="tnum mt-1 text-2xl font-semibold text-brand">
              ₹{amount.toLocaleString('en-IN')}
            </p>
            <AmountInWords value={amount} />
          </div>
          <div className="mt-5 flex justify-end">
            <DialogClose className="border border-border px-4 py-2 text-sm font-medium hover:bg-background">
              Done
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <footer className="mt-9 border-t border-border pt-5 text-sm text-text-secondary">
        Responsive by design · Check at 360px width · Use keyboard navigation · Switch between
        Light, Dark and System themes.
      </footer>
    </main>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{eyebrow}</p>
      <h2 id={id} className="mt-1 text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-1 max-w-2xl text-sm text-text-secondary">{description}</p>
    </div>
  );
}
