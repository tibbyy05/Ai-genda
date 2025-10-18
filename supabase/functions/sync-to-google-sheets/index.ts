import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.75.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

const GOOGLE_SHEET_ID = "1pPpK8-vFOw2oEnIQ4c9Nx4EfSyjqYF_xzcBCeebSj90";
const SHEET_NAME = "Sheet1";
const SERVICE_ACCOUNT = JSON.parse(Deno.env.get("GOOGLE_SERVICE_ACCOUNT") || "{}");