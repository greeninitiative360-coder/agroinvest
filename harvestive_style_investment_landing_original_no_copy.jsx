import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Leaf, LineChart, Lock, Phone, Wallet, Users, Star, Globe2, Calculator, ShieldCheck, Mail, ChevronRight } from "lucide-react";

// NOTE: This is an ORIGINAL template inspired by the structure you shared.
// It does not copy brand assets, text, or proprietary code.
// Replace names, images, and copy with your own.

const plans = [
  {
    name: "Starter",
    cadence: "Every day",
    min: 100,
    max: 9999,
    cycles: 5,
    roi: 3.5,
    affiliate: [8,12,16,20,30],
  },
  {
    name: "Premium",
    cadence: "Every day",
    min: 5000,
    max: 24999,
    cycles: 2,
    roi: 4.5,
    affiliate: [2,5,8,10,15],
  },
  {
    name: "Investor",
    cadence: "Every day",
    min: 25000,
    max: 39999,
    cycles: 5,
    roi: 7.5,
    affiliate: [5,10,15,20,30],
  },
  {
    name: "Confidential",
    cadence: "Every day",
    min: 40000,
    max: 1000000,
    cycles: 10,
    roi: 12.0,
    affiliate: [5,10,15,20,25],
  },
] as const;

function EarningsCalculator() {
  const [amount, setAmount] = useState(1000);
  const [plan, setPlan] = useState<typeof plans[number]>(plans[0]);

  const result = useMemo(() => {
    const daily = (amount * (plan.roi / 100));
    const total = daily * plan.cycles;
    return { daily, total };
  }, [amount, plan]);

  return (
    <Card className="w-full bg-white/60 backdrop-blur border shadow-sm">
      <CardHeader className="flex flex-col gap-2">
        <CardTitle className="text-xl flex items-center gap-2"><Calculator className="h-5 w-5"/> Profit calculator</CardTitle>
        <p className="text-sm text-muted-foreground">Estimate potential earnings based on plan ROI and cycle count. Replace with your real math rules.</p>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Amount (USD)</label>
          <Input type="number" min={0} value={amount} onChange={(e)=> setAmount(parseFloat(e.target.value || "0"))} />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium">Choose plan</label>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {plans.map((p)=> (
              <button key={p.name} onClick={()=> setPlan(p)} className={`rounded-2xl border p-3 text-left transition hover:shadow ${plan.name===p.name?"border-primary ring-1 ring-primary":""}`}>
                <div className="font-semibold">{p.name}</div>
                <div className="text-xs text-muted-foreground">ROI {p.roi}% · {p.cycles} cycles</div>
                <div className="text-[11px] text-muted-foreground">Range ${p.min.toLocaleString()} – ${p.max.toLocaleString()}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 grid sm:grid-cols-2 gap-4 mt-2">
          <Card className="bg-muted/30">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground">Projected daily</div>
              <div className="text-2xl font-bold">${result.daily.toFixed(2)}</div>
            </CardContent>
          </Card>
          <Card className="bg-muted/30">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground">Projected total (all cycles)</div>
              <div className="text-2xl font-bold">${result.total.toFixed(2)}</div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="flex gap-3">
      <div className="shrink-0 p-2 rounded-xl bg-primary/10"><Icon className="h-5 w-5"/></div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground">{desc}</div>
      </div>
    </div>
  );
}

export default function HarvestiveStyleLanding() {
  return (
    <div className="min-h-screen text-slate-900">
      {/* Top bar */}
      <div className="w-full text-sm bg-slate-50 border-b">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2"><Mail className="h-4 w-4"/><a href="mailto:[email protected]" className="hover:underline">[email protected]</a></div>
          <div className="flex items-center gap-4"><Phone className="h-4 w-4"/><span>+1 (000) 000‑0000</span></div>
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-green-500 to-emerald-400 grid place-items-center text-white font-bold">Ag</div>
            <span className="font-semibold tracking-tight">AgriInvest Pro</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-primary">Home</a>
            <a href="#plans" className="hover:text-primary">Plans</a>
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
            <a href="#blog" className="hover:text-primary">Blog</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden sm:inline-flex">Login</Button>
            <Button className="rounded-2xl">Sign up</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 to-white"/>
        <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="space-y-6">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">Long‑term value through smart agriculture & asset management</h1>
            <p className="text-muted-foreground text-lg">We help individuals and businesses participate in agriculture and diversified assets with transparent plans, thoughtful risk controls, and clear reporting.</p>
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl">Get started</Button>
              <Button variant="outline" className="rounded-2xl">Know more</Button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div>
                <div className="text-2xl font-bold">15+</div>
                <div className="text-xs text-muted-foreground">Years experience*</div>
              </div>
              <div>
                <div className="text-2xl font-bold">$250M</div>
                <div className="text-xs text-muted-foreground">Capital deployed*</div>
              </div>
              <div>
                <div className="text-2xl font-bold">120k</div>
                <div className="text-xs text-muted-foreground">Global users*</div>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground">* Example figures. Replace with your audited metrics.</p>
          </motion.div>

          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.1}}>
            <Card className="rounded-3xl shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><LineChart className="h-5 w-5"/> Markets widget placeholder</CardTitle>
                <p className="text-sm text-muted-foreground">Embed any charting iframe or KPIs here.</p>
              </CardHeader>
              <CardContent>
                <div className="aspect-video w-full rounded-xl border grid place-items-center text-sm text-muted-foreground">TradingView / KPI iframe goes here</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16" id="about">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold">We make investing simple</h2>
              <p className="text-muted-foreground">An independent firm focused on real‑economy opportunities in agriculture. This starter copy is original—tailor it to your compliance and disclosures.</p>
              <div className="grid sm:grid-cols-2 gap-6">
                <Feature icon={ShieldCheck} title="Legal & compliant" desc="Operate with clear registrations and robust policies."/>
                <Feature icon={Phone} title="24/7 support" desc="Email, chat and callback across time zones."/>
                <Feature icon={Lock} title="Secure by design" desc="Encryption, MFA, and segregated accounts."/>
                <Feature icon={Globe2} title="Multi‑platform" desc="Web and mobile access with responsive design."/>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {title:"Fertilizer production", icon:Leaf, text:"Quality‑first inputs that improve yield stability."},
                {title:"Crop production", icon:Users, text:"Partner operations from seeding to offtake."},
                {title:"Livestock", icon:Star, text:"Traceability and welfare standards across supply chains."},
              ].map((s)=> (
                <Card key={s.title} className="rounded-2xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2"><s.icon className="h-4 w-4"/>{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">{s.text}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-16 bg-slate-50 border-y">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between gap-6 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Plans</h2>
            <Tabs defaultValue="daily">
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly" disabled>Weekly</TabsTrigger>
                <TabsTrigger value="monthly" disabled>Monthly</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((p)=> (
              <Card key={p.name} className="rounded-2xl hover:shadow-lg transition">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2"><Wallet className="h-5 w-5"/>{p.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">{p.cadence}</div>
                  <ul className="text-sm space-y-1">
                    <li>Minimum ${p.min.toLocaleString()}</li>
                    <li>Maximum ${p.max.toLocaleString()}</li>
                    <li>{p.cycles} payout cycles</li>
                    <li className="font-medium">ROI {p.roi}%</li>
                  </ul>
                  <div className="pt-2">
                    <div className="text-xs text-muted-foreground mb-1">Affiliate example</div>
                    <div className="flex flex-wrap gap-1 text-xs">
                      {p.affiliate.map((a,i)=> (
                        <span key={i} className="px-2 py-1 rounded-full bg-emerald-50 border">L{i+1}: {a}%</span>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full rounded-2xl mt-2">Invest now</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <EarningsCalculator/>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Everything you need to move fast—safely</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <Feature icon={ShieldCheck} title="Audits & reporting" desc="Regular third‑party reviews and transparent dashboards."/>
              <Feature icon={LineChart} title="Research & analysis" desc="Data‑informed decisions for plan design and risk."/>
              <Feature icon={Lock} title="Withdrawals" desc="Convenient options with security checks and SLAs."/>
              <Feature icon={Users} title="Trusted community" desc="A growing base of long‑term participants."/>
            </div>
          </div>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Getting started</CardTitle>
              <p className="text-sm text-muted-foreground">Three quick steps to your first position.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {["Create an account","Choose a plan","Track and withdraw"].map((s, i)=> (
                <div key={s} className="flex gap-3 items-start">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 grid place-items-center font-semibold">{i+1}</div>
                  <div>
                    <div className="font-medium">{s}</div>
                    <div className="text-sm text-muted-foreground">Short helper copy goes here.</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50 border-y">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is my deposit safe?</AccordionTrigger>
              <AccordionContent>
                We use standard industry security and keep client assets segregated. Replace this with your regulated status and official language.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is opening an account free?</AccordionTrigger>
              <AccordionContent>
                Yes. There are no onboarding fees. Transaction or performance fees, if any, should be disclosed in your terms.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>When can I withdraw profits?</AccordionTrigger>
              <AccordionContent>
                Define your payout schedules clearly (e.g., after cycle completion) and any lock‑ups or holding periods.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>How do withdrawals work?</AccordionTrigger>
              <AccordionContent>
                Provide supported methods (bank, stablecoins, etc.) and expected processing times—subject to verification.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Contact us</h2>
            <p className="text-muted-foreground mb-4">Questions about onboarding, plans, or partnerships? Send a note.</p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> [email protected]</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> +1 (000) 000‑0000</div>
            </div>
          </div>
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="First name"/>
                <Input placeholder="Last name"/>
              </div>
              <Input placeholder="Email"/>
              <Textarea placeholder="How can we help?"/>
              <Button className="rounded-2xl w-fit">Send <ChevronRight className="ml-1 h-4 w-4"/></Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h3 className="text-xl md:text-2xl font-semibold">Join our newsletter</h3>
            <p className="text-white/80 text-sm">Get product updates and market notes in your inbox.</p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="you@example.com" className="bg-white text-slate-900"/>
            <Button variant="secondary" className="rounded-2xl">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-2xl bg-emerald-500 grid place-items-center font-bold">Ag</div>
            <p className="text-sm text-slate-300">© {new Date().getFullYear()} AgriInvest Pro. All rights reserved.</p>
          </div>
          <div>
            <div className="font-semibold mb-3">Company</div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#about" className="hover:underline">About</a></li>
              <li><a href="#blog" className="hover:underline">Blog</a></li>
              <li><a href="#contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Legal</div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:underline">Terms</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
              <li><a href="#" className="hover:underline">Disclosures</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Get the app</div>
            <div className="text-sm text-slate-300">iOS · Android · Web</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
