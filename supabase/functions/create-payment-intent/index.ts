import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  console.log(`[${new Date().toISOString()}] Received ${req.method} request`);

  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    console.log("Reading request body...");
    const {
      amount,
      planName,
      priceId,
      customerEmail,
      customerName,
      cardNumber,
      expMonth,
      expYear,
      cvc,
      zipCode,
      promoCode,
      trialDays = 14
    } = await req.json();

    console.log("Request data:", { amount, planName, priceId, customerEmail, trialDays });

    const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY");
    console.log("Stripe key present:", !!stripeSecretKey);

    if (!stripeSecretKey) {
      throw new Error("STRIPE_SECRET_KEY environment variable is not set");
    }

    if (!planName || !customerEmail || !priceId) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log("Using test payment method token for development...");
    const testToken = "tok_visa";

    console.log("Creating or retrieving Stripe customer...");
    const customersResponse = await fetch(
      `https://api.stripe.com/v1/customers?email=${encodeURIComponent(customerEmail)}&limit=1`,
      {
        headers: {
          "Authorization": `Bearer ${stripeSecretKey}`,
        },
      }
    );

    let customer;
    const existingCustomers = await customersResponse.json();

    if (existingCustomers.data && existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
      console.log("Found existing customer:", customer.id);
    } else {
      console.log("Creating new customer with test token...");
      const createCustomerResponse = await fetch("https://api.stripe.com/v1/customers", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${stripeSecretKey}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          email: customerEmail,
          name: customerName || "",
          source: testToken,
          "metadata[plan_name]": planName,
        }).toString(),
      });

      if (!createCustomerResponse.ok) {
        const errorData = await createCustomerResponse.json();
        console.error("Error creating customer:", errorData);
        throw new Error(errorData.error?.message || "Failed to create customer");
      }

      customer = await createCustomerResponse.json();
      console.log("Created customer:", customer.id);
    }

    console.log("Creating subscription with trial...");
    const trialEnd = Math.floor(Date.now() / 1000) + (trialDays * 24 * 60 * 60);

    const subscriptionParams = new URLSearchParams({
      customer: customer.id,
      "items[0][price]": priceId,
      trial_end: trialEnd.toString(),
      "metadata[plan_name]": planName,
      "metadata[promo_code]": promoCode || "",
    });

    const subscriptionResponse = await fetch("https://api.stripe.com/v1/subscriptions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${stripeSecretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: subscriptionParams.toString(),
    });

    if (!subscriptionResponse.ok) {
      const errorData = await subscriptionResponse.json();
      console.error("Error creating subscription:", errorData);
      throw new Error(errorData.error?.message || "Failed to create subscription");
    }

    const subscription = await subscriptionResponse.json();
    console.log("Subscription created:", subscription.id, "Status:", subscription.status);

    return new Response(
      JSON.stringify({
        subscriptionId: subscription.id,
        customerId: customer.id,
        status: subscription.status,
        clientSecret: subscription.latest_invoice?.payment_intent?.client_secret || null,
        requiresAction: subscription.status === 'incomplete',
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error creating subscription:", error);
    console.error("Error stack:", error.stack);
    return new Response(
      JSON.stringify({
        error: error.message || "Internal server error",
        details: error.toString()
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});