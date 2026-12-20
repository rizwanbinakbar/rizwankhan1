import { Button } from "./ui/button";
import { ArrowRight, Mail } from "lucide-react";

export function Hero() {
  return (
    <div className="section-wrap pt-14 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl border-b border-border pb-20 text-center">
          <p className="section-label">Rizwan Khan, Independent Reporting Consultant</p>
          <h1 className="font-display mx-auto mt-6 max-w-4xl text-balance text-5xl leading-[0.96] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            I turn scattered business data into reporting you can trust.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
            I connect finance, CRM and spreadsheet data into one automated reporting system, so you can see profit
            and sales clearly without hiring a full-time data engineer.
          </p>

          <div className="mx-auto mt-8 flex max-w-3xl min-w-0 flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <a href="/case-studies/led-lighting-data-silos">
                See a client case study
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
              <a href="#projects">
                View Projects
              </a>
            </Button>
            <Button size="lg" variant="ghost" asChild className="w-full sm:w-auto">
              <a href="mailto:rizwanfordata@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </a>
            </Button>
          </div>

          <p className="mx-auto mt-10 max-w-xl text-sm font-medium leading-6 text-muted-foreground">
            15 client projects delivered, including two multi-system reporting builds.
          </p>
        </div>
      </div>
    </div>
  );
}
