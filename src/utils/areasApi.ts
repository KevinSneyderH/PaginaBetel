import { useCallback, useEffect, useState } from "react";
import { AREAS_CONTACTO, type AreaContacto } from "../data/companyData";
import { useCambiosEnVivo } from "./realtime";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

interface AreaEspecialRow {
  slug: string;
  nombre: string;
  descripcion: string | null;
  telefono: string;
  telefono_mostrar: string | null;
  palabras_clave: string[] | null;
}

function normalizarDigitosColombia(telefono: string): string {
  const digits = telefono.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("57")) {
    return digits.slice(2);
  }
  return digits;
}

function normalizarPalabraClave(valor: string): string {
  return valor
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function fetchAreasEspeciales(signal?: AbortSignal): Promise<AreaContacto[]> {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    return AREAS_CONTACTO;
  }

  const url = new URL(`${SUPABASE_URL}/rest/v1/areas_especiales`);
  url.search = new URLSearchParams({
    select: "slug,nombre,descripcion,telefono,telefono_mostrar,palabras_clave",
    activa: "eq.true",
    order: "orden.asc,nombre.asc",
  }).toString();

  const response = await fetch(url, {
    cache: "no-store",
    signal,
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar áreas especiales.`);
  }

  const rows = (await response.json()) as AreaEspecialRow[];
  if (!Array.isArray(rows) || rows.length === 0) {
    return AREAS_CONTACTO;
  }

  const mapped = rows
    .map((row): AreaContacto => {
      const telefonoLimpio = normalizarDigitosColombia(String(row.telefono ?? ""));
      const palabras = Array.isArray(row.palabras_clave)
        ? row.palabras_clave.map((k) => normalizarPalabraClave(String(k))).filter(Boolean)
        : [];
      return {
        id: String(row.slug ?? "").trim() || normalizarPalabraClave(String(row.nombre ?? "")),
        nombre: String(row.nombre ?? "").trim(),
        descripcion: String(row.descripcion ?? "").trim(),
        telefono: telefonoLimpio,
        telefonoMostrar: String(row.telefono_mostrar ?? "").trim() || `+57 ${telefonoLimpio}`,
        palabrasClave: palabras,
      };
    })
    .filter((area) => area.nombre.length > 0 && area.telefono.length >= 7);

  return mapped.length > 0 ? mapped : AREAS_CONTACTO;
}

export function useAreasEspeciales() {
  const [areas, setAreas] = useState<AreaContacto[]>(AREAS_CONTACTO);

  const cargar = useCallback(async () => {
    try {
      const data = await fetchAreasEspeciales();
      if (data && data.length > 0) {
        setAreas(data);
      }
    } catch {
      // Mantiene AREAS_CONTACTO de respaldo si no hay red o la tabla no está disponible
    }
  }, []);

  useEffect(() => {
    void cargar();
  }, [cargar]);

  useCambiosEnVivo(["areas_especiales"], cargar);

  return { areas, recargar: cargar };
}
