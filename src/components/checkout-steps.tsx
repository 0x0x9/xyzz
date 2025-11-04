
'use client';

import { cn } from '@/lib/utils';
import { ShoppingCart, CreditCard, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Panier', href: '/cart', icon: ShoppingCart },
  { name: 'Paiement', href: '/checkout', icon: CreditCard },
  { name: 'Confirmation', href: '#', icon: CheckCircle },
];

export function CheckoutSteps({ currentStep }: { currentStep: 'cart' | 'payment' | 'confirmation' }) {
  const currentStepIndex = currentStep === 'cart' ? 0 : currentStep === 'payment' ? 1 : 2;

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
            <>
              {stepIdx < currentStepIndex ? (
                // Completed step
                <Link href={step.href} className="group flex w-full items-center">
                  <span className="flex items-center px-6 py-4 text-sm font-medium">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary group-hover:bg-primary/90">
                      <CheckCircle className="h-6 w-6 text-primary-foreground" />
                    </span>
                    <span className="ml-4 hidden text-sm font-medium text-foreground md:inline-block">{step.name}</span>
                  </span>
                </Link>
              ) : stepIdx === currentStepIndex ? (
                // Current step
                <Link href={step.href} className="flex items-center px-6 py-4 text-sm font-medium" aria-current="step">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary">
                    <step.icon className="h-6 w-6 text-primary" />
                  </span>
                  <span className="ml-4 hidden text-sm font-medium text-primary md:inline-block">{step.name}</span>
                </Link>
              ) : (
                // Upcoming step
                <div className="group flex items-center">
                  <span className="flex items-center px-6 py-4 text-sm font-medium">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-border">
                      <step.icon className="h-6 w-6 text-muted-foreground" />
                    </span>
                    <span className="ml-4 hidden text-sm font-medium text-muted-foreground md:inline-block">
                      {step.name}
                    </span>
                  </span>
                </div>
              )}

              {/* Connector */}
              {stepIdx !== steps.length - 1 ? (
                <div className="absolute right-0 top-0 hidden h-full w-5 md:block" aria-hidden="true">
                  <svg
                    className={cn(
                      'h-full w-full',
                      stepIdx < currentStepIndex ? 'text-primary' : 'text-border'
                    )}
                    viewBox="0 0 22 80"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0.5 0V30L10.5 40L0.5 50V80"
                      stroke="currentColor"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              ) : null}
            </>
          </li>
        ))}
      </ol>
    </nav>
  );
}
