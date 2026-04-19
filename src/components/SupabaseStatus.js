"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function SupabaseStatus() {
  const [status, setStatus] = useState("Testando Supabase...");

  useEffect(() => {
    let mounted = true;

    async function testConnection() {
      const { error } = await supabase.from("books").select("id").limit(1);

      if (!mounted) return;

      if (error) {
        setStatus(`Supabase respondeu: ${error.message}`);
        return;
      }

      setStatus("Supabase conectado: tabela books acessivel.");
    }

    testConnection();

    return () => {
      mounted = false;
    };
  }, []);

  return <p className="supabase-status">{status}</p>;
}
