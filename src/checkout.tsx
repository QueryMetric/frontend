import { useMemo, useState, useEffect, type FormEvent } from "react";
// removed unused wouter import — routing is handled by react-router in the app
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { CreditCard, Lock, CheckCircle2 } from "lucide-react";
import { PRICING_DATA } from "./data";

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "No hidden fees or surprises. You know exactly what you're paying for.",
    features: [
      "Up to 5,000 tests",
      "Basic AI prioritization",
      "GitHub integration",
      "Email support",
      "7-day history",
    ],
    highlighted: false,
    icon: "/images/price icons.webp",
  },
  {
    name: "Pro",
    price: "$149",
    period: "/month",
    description: "No hidden fees or surprises. You know exactly what you're paying for.",
    features: [
      "Up to 50,000 tests",
      "Advanced ML prioritization",
      "All CI/CD integrations",
      "Predictive failure analysis",
      "Executive dashboards",
    ],
    highlighted: true,
    icon: "/images/price icons (2).webp",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "No hidden fees or surprises. You know exactly what you're paying for.",
    features: [
      "Unlimited tests",
      "Custom ML models",
      "On-premise deployment",
      "SSO & SAML",
      "Dedicated CSM",
    ],
    highlighted: false,
    icon: "/images/price icons (3).webp",
  },
];

const elementStyle = {
  base: {
    fontSize: "16px",
    color: "#fff",
    fontFamily: "inherit",
    "::placeholder": {
      color: "rgba(255,255,255,0.6)",
    },
  },
  invalid: {
    color: "#ffb3b3",
    iconColor: "#ffb3b3",
  },
};

const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

const pricingMap: Record<string, { monthly?: number | string; yearly?: number | string }> = {
  Starter: { monthly: 0, yearly: 0 },
  Growth: { monthly: 49, yearly: 39 },
  Scale: { monthly: 149, yearly: 119 },
  Pro: { monthly: 149, yearly: 119 },
  Enterprise: { monthly: "Custom", yearly: "Custom" },
};

function CheckoutForm({ plan, billing }: { plan: string; billing: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail || !isValidEmail(trimmedEmail)) {
      setFormError("Please enter your name and a valid email address.");
      return;
    }

    const cardNumber = elements.getElement(CardNumberElement);
    if (!cardNumber) {
      setFormError("Card details could not be loaded. Please refresh and try again.");
      return;
    }

    setFormError("");
    setIsProcessing(true);

    const { error } = await stripe.createPaymentMethod({
      type: "card",
      card: cardNumber,
      billing_details: {
        name: trimmedName,
        email: trimmedEmail,
      },
    });

    setIsProcessing(false);

    if (error) {
      console.error(error);
      setFormError(error.message || "Payment could not be processed.");
      return;
    }

    setIsComplete(true);
  };

  const tier = PRICING_DATA.find(
    (t) => t.name === plan || t.id === plan || t.name.toLowerCase() === plan.toLowerCase()
  );
  const mappedPrice = tier
    ? billing === "monthly"
      ? tier.priceMonthly
      : tier.priceYearly
    : undefined;
  const price = mappedPrice === undefined ? undefined : String(mappedPrice);
  const isNumericPrice = price != null && !Number.isNaN(Number(price));

  if (isComplete) {
    return (
      <div className='text-center py-8'>
        <CheckCircle2 className='w-16 h-16 mx-auto mb-4 text-accent-green' />
        <h2 className='text-2xl font-bold mb-2 text-white'>Payment Successful!</h2>
        <p className='text-sm mb-4 text-light-highlight/80'>Thank you for subscribing to the {plan} plan.</p>
        <p className='text-xs text-light-highlight/60'>A confirmation email will be sent shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-5'>
      <div className='rounded-xl border border-border bg-background/50 p-4'>
        <div className='flex items-center justify-between mb-3'>
          <div>
            <h3 className='text-lg font-semibold text-foreground'>{plan} Plan</h3>
            <p className='text-xs text-muted-foreground'>{billing === 'monthly' ? 'Billed monthly' : 'Billed annually'}</p>
          </div>
          {price != null && (
            <div className='text-right'>
              <span className='text-2xl font-bold text-foreground'>{isNumericPrice ? `$${price}` : price}</span>
              <span className='text-sm ml-1 text-muted-foreground'>{isNumericPrice ? `/${billing === 'monthly' ? 'mo' : 'yr'}` : ''}</span>
            </div>
          )}
        </div>
        <div className='border-t border-foreground/10 pt-3 flex justify-between text-sm'>
          <span className='text-foreground/70'>Total due today</span>
          <span className='font-semibold text-foreground'>{isNumericPrice ? `$${price}` : price ?? 'Custom'}</span>
        </div>
      </div>

      <div className='space-y-3'>
        <h4 className='text-sm font-medium flex items-center gap-2 text-white'>Contact Information</h4>
        <div className='grid gap-3'>
          <div>
            <label htmlFor='name' className='text-xs text-light-highlight/60'>Full Name</label>
            <input id='name' type='text' placeholder='John Doe' value={name} onChange={(e) => setName(e.target.value)} className='mt-1 bg-dark-deep/80 border border-accent-green/10 focus:border-accent-green placeholder:text-light-highlight/50 text-white w-full px-3 py-2 rounded' />
          </div>
          <div>
            <label htmlFor='email' className='text-xs text-light-highlight/60'>Email Address</label>
            <input id='email' type='email' placeholder='john@example.com' value={email} onChange={(e) => setEmail(e.target.value)} className='mt-1 bg-dark-deep/80 border border-accent-green/10 focus:border-accent-green placeholder:text-light-highlight/50 text-white w-full px-3 py-2 rounded' />
          </div>
        </div>
      </div>

      <div className='space-y-3'>
        <h4 className='text-sm font-medium flex items-center gap-2 text-white'>
          <CreditCard className='w-4 h-4 text-accent-green' />
          Payment Details
        </h4>

        <div>
          <label className='text-xs text-light-highlight/60'>Card Number</label>
          <div className='mt-1 rounded-md border border-accent-green/10 bg-dark-deep/70 px-3 py-2.5'>
            <CardNumberElement options={{ style: elementStyle, showIcon: true }} />
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
          <div>
            <label className='text-xs text-light-highlight/60'>Expiry Date</label>
            <div className='mt-1 rounded-md border border-accent-green/10 bg-dark-deep/70 px-3 py-2.5'>
              <CardExpiryElement options={{ style: elementStyle }} />
            </div>
          </div>
          <div>
            <label className='text-xs text-light-highlight/60'>CVC</label>
            <div className='mt-1 rounded-md border border-accent-green/10 bg-dark-deep/70 px-3 py-2.5'>
              <CardCvcElement options={{ style: elementStyle }} />
            </div>
          </div>
        </div>
      </div>

      {formError && <p className='text-sm text-red-400'>{formError}</p>}

      <button type='submit' className='w-full h-11 text-base font-medium bg-gradient-to-r from-accent-green to-accent-dark-green border-0 rounded' disabled={!stripe || isProcessing}>
        {isProcessing ? (
          <span className='flex items-center gap-2'>
            <span className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
            Processing...
          </span>
        ) : (
          <span className='flex items-center gap-2'>
            <Lock className='w-4 h-4' />
            Pay {isNumericPrice ? `$${price}` : price ?? '—'}
          </span>
        )}
      </button>

      <p className='text-xs text-center text-muted-foreground'>
        <Lock className='w-3 h-3 inline mr-1' />
        Secured by Stripe. Your payment info is encrypted.
      </p>
    </form>
  );
}
export default function CheckoutSandbox() {
  // routing handled via react-router; no local useLocation needed here

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch (e) {
      // ignore in test environments
    }
  }, []);

  const params = new URLSearchParams(window.location.search);
  const plan = params.get("plan") || "Growth";
  const billing = params.get("billing") || "monthly";

  const stripePromise = useMemo(() => {
    const key = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as
      | string
      | undefined;
    if (!key) {
      console.warn(
        "VITE_STRIPE_PUBLISHABLE_KEY is not set. Stripe Elements will not load."
      );
      return null;
    }
    return loadStripe(key);
  }, []);

  return (
    <div
      className='min-h-screen flex flex-col'
      style={{
        backgroundImage: "url('/images/Desktop%20-%2018%20(2).svg')",
        backgroundSize: "cover",
        backgroundPosition: "bottom",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
      }}
    >
      <main className='flex-1 flex items-center justify-center px-4 py-16'>
        <div className='w-full max-w-3xl glass shadow-2xl p-6 bg-primary-dark/70 border border-accent-green/10'>
          <div className='flex items-center gap-2 mb-5'>
            <CreditCard className='w-6 h-6 text-primary' />
            <h1 className='text-2xl font-bold text-foreground'>
              Complete Your Purchase
            </h1>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <div className='lg:col-span-1'>
              <div className='rounded-xl border border-accent-green/10 p-4 bg-dark-deep/60'>
                <h3 className='text-lg font-semibold text-white mb-1'>Order Summary</h3>
                <p className='text-sm text-light-highlight/70 mb-4'>Review the plan and billing before completing payment.</p>
                <div className='text-sm text-light-highlight/80'>
                  <p className='font-medium'>Plan: <span className='font-bold text-white'>{plan}</span></p>
                  <p className='mt-2'>Billing: <span className='font-bold text-white'>{billing}</span></p>
                </div>
              </div>
            </div>

            <div className='lg:col-span-2'>
              <div className='rounded-xl border border-accent-green/10 p-4 bg-primary-dark/60'>
                <h3 className='text-lg font-semibold text-white mb-1'>Payment Details</h3>
                <p className='text-sm text-light-highlight/70 mb-4'>Securely enter your payment information.</p>
                {stripePromise ? (
                  <Elements stripe={stripePromise} >
                    <CheckoutForm plan={plan} billing={billing} />
                  </Elements>
                ) : (
                  <CheckoutFormFallback plan={plan} billing={billing} />
                )}
              </div>
            </div>
          </div>

          <div className='mt-5 pt-4 border-t border-accent-green/8'>
            <a href="/">
              <button
                className='w-full text-accent-green/90 bg-transparent border border-accent-green/10 hover:bg-accent-green/6 py-2 rounded'
              >
                ← Back to Home
              </button>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

function CheckoutFormFallback({ plan, billing }: { plan: string; billing: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [formError, setFormError] = useState("");

  const tierFb = PRICING_DATA.find(
    (t) => t.name === plan || t.id === plan || t.name.toLowerCase() === plan.toLowerCase()
  );
  const mappedPriceFb = tierFb ? (billing === "monthly" ? tierFb.priceMonthly : tierFb.priceYearly) : undefined;
  const price = mappedPriceFb === undefined ? undefined : String(mappedPriceFb);
  const isNumericPrice = price != null && !Number.isNaN(Number(price));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail || !isValidEmail(trimmedEmail) || !cardNumber.trim() || !cardExpiry.trim() || !cardCvc.trim()) {
      setFormError("Please fill in all required fields before submitting payment.");
      return;
    }

    setFormError("");
    setIsProcessing(true);
    // simulate network/payment delay
    await new Promise((r) => setTimeout(r, 800));
    setIsProcessing(false);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className='text-center py-8'>
        <CheckCircle2 className='w-16 h-16 mx-auto mb-4 text-primary' />
        <h2 className='text-2xl font-bold mb-2 text-foreground'>
          Payment Successful!
        </h2>
        <p className='text-sm mb-4 text-foreground'>
          Thank you for subscribing to the {plan} plan.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-5'>
      <div className='rounded-xl border border-border bg-background/50 p-4'>
        <div className='flex items-center justify-between mb-3'>
          <div>
            <h3 className='text-lg font-semibold text-foreground'>
              {plan} Plan
            </h3>
            <p className='text-xs text-muted-foreground'>
              {billing === "monthly" ? "Billed monthly" : "Billed annually"}
            </p>
          </div>
          {price != null && (
            <div className='text-right'>
              <span className='text-2xl font-bold text-foreground'>
                {isNumericPrice ? `$${price}` : price}
              </span>
              <span className='text-sm ml-1 text-muted-foreground'>
                {isNumericPrice ? `/${billing === "monthly" ? "mo" : "yr"}` : ""}
              </span>
            </div>
          )}
        </div>
        <div className='border-t border-border pt-3 flex justify-between text-sm'>
          <span className='text-muted-foreground'>Total due today</span>
          <span className='font-semibold text-foreground'>
            {isNumericPrice ? `$${price}` : price ?? "Custom"}
          </span>
        </div>
      </div>

      <div className='space-y-3'>
        <h4 className='text-sm font-medium flex items-center gap-2 text-foreground'>
          Contact Information
        </h4>
        <div className='grid gap-3'>
          <div>
            <label htmlFor='fb-name' className='text-xs text-muted-foreground'>
              Full Name
            </label>
            <input id='fb-name' type='text' placeholder='John Doe' value={name} onChange={(e) => setName(e.target.value)} className='mt-1 bg-background/50 border border-border focus:border-primary placeholder:text-muted-foreground text-foreground w-full px-3 py-2 rounded' />
          </div>
          <div>
            <label htmlFor='fb-email' className='text-xs text-muted-foreground'>
              Email Address
            </label>
            <input id='fb-email' type='email' placeholder='john@example.com' value={email} onChange={(e) => setEmail(e.target.value)} className='mt-1 bg-background/50 border border-border focus:border-primary placeholder:text-muted-foreground text-foreground w-full px-3 py-2 rounded' />
          </div>
        </div>
      </div>

      <div className='space-y-3'>
        <h4 className='text-sm font-medium flex items-center gap-2 text-foreground'>
          <CreditCard className='w-4 h-4' />
          Payment (Test Mode)
        </h4>

          <div>
            <label className='text-xs text-muted-foreground'>
              Card Number
            </label>
            <input
              placeholder='4242 4242 4242 4242'
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className='mt-1 bg-background/50 border border-border focus:border-primary placeholder:text-muted-foreground text-foreground w-full px-3 py-2 rounded'
            />
          </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
          <div>
            <label className='text-xs text-muted-foreground'>
              Expiry Date
            </label>
            <input
              placeholder='MM / YY'
              value={cardExpiry}
              onChange={(e) => setCardExpiry(e.target.value)}
              className='mt-1 bg-background/50 border border-border focus:border-primary placeholder:text-muted-foreground text-foreground w-full px-3 py-2 rounded'
            />
          </div>
          <div>
            <label className='text-xs text-muted-foreground'>
              CVC
            </label>
            <input
              placeholder='123'
              value={cardCvc}
              onChange={(e) => setCardCvc(e.target.value)}
              className='mt-1 bg-background/50 border border-border focus:border-primary placeholder:text-muted-foreground text-foreground w-full px-3 py-2 rounded'
            />
          </div>
        </div>

        <div className='text-sm text-muted-foreground'>
          <p className='mt-2'>This is a non-secure, local test input only — it does not process real payments.</p>
        </div>
      </div>

      {formError && <p className='text-sm text-red-400'>{formError}</p>}

      <button type='submit' className='w-full h-11 text-base font-medium rounded' disabled={isProcessing}>
        {isProcessing ? (
          <span className='flex items-center gap-2'>
            <span className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
            Processing...
          </span>
        ) : (
          <span className='flex items-center gap-2'>
            <Lock className='w-4 h-4' />
            Pay {isNumericPrice ? `$${price}` : price ?? "—"}
          </span>
        )}
      </button>

      <p className='text-xs text-center text-muted-foreground'>
        <Lock className='w-3 h-3 inline mr-1' />
        Secured by Stripe (test mode).
      </p>
    </form>
  );
}
